import { Component, ElementRef, OnInit, Renderer2 } from '@angular/core';
import { Router } from '@angular/router';
import { ConsentService } from 'src/app/service/consent.service';
import { environment } from 'src/environments/environment';
import { DataSharingService } from 'src/app/service/data-sharing.service';
import { CustomKeycloakService } from 'src/app/core/services/custom-keycloak.service';
import { GetTokenDataService } from 'src/app/service/get-token-data.service';

@Component({
  selector: 'app-preview-consent-management',
  templateUrl: './preview-consent-management.component.html',
  styleUrls: ['./preview-consent-management.component.scss']
})
export class PreviewConsentManagementComponent implements OnInit{

  constentStyleData;
  isLoggedin: boolean = false;
  getfiTypes = [];
  rowData = [];
  gridOptions: object = {};
  tokenData;
  displayedColumns: string[] = ['Customer ID', 'Consent Handle', 'Status', 'Consent Generation Date','Consent Start Date','Consent Expiry Date','Consent Type','FI Type','Action'];
  constructor(private consentService:ConsentService,private router: Router, private el: ElementRef,
    private renderer: Renderer2,private dataService: DataSharingService,private customKeycloakService: CustomKeycloakService,
    private tokenService : GetTokenDataService
    ) {
      this.gridOptions = {
        cacheBlockSize: environment.default_page_size,
        // rowModelType: 'serverSide',
        // suppressServerSideInfiniteScroll: "partial",
        suppressHorizontalScroll: true,
        enableRangeSelection: true,
        enableCharts: true,
        animateRows: true
      }
    }
  ngOnInit(): void {
    this.tokenData = this.tokenService.getTokenData();
    this.customKeycloakService.isLoggedIn().then((response: boolean) => {
      this.isLoggedin = true;
      console.log("Logged in response:", response);
      if (response) {
        // this.getAllConsents();
        window.addEventListener('message', this.receiveMessageFromParent.bind(this));
        this.consentService.getAllFiTypes().subscribe((res) => {
          this.getfiTypes = res.result.data;
          // console.log("fiTypes---------------------",this.fiTypes)
        }, (error) => {
          console.log("error", error);
        });
      } else {
        localStorage.clear();
        this.router.navigate(['/auth/login']);
        // this.customKeycloakService.logout();
      }
    }).catch((error) => {
      console.log("error", error);
      // localStorage.clear();
      this.router.navigate(['/auth/login']);
    })
    // this.dataService.showHeader(true,localStorage.getItem('username')) //<---
    this.dataService.showHeader(true,this.tokenData?.username);

  }

  receiveMessageFromParent(event: MessageEvent) {
    // Access the received data
    if (event.data && event.data !== 'supported' && event.data !== 'unsupported' && event.data !== 'unchanged') {
      const serializedData = event.data;
      // used this next line to remove the object object error
      // const jsonString = JSON.stringify(serializedData);
      this.constentStyleData = JSON.parse(serializedData);
      if(this.constentStyleData.textColor || this.constentStyleData.fontsFamily) {
        const data = document.getElementById('agGrid') as HTMLElement
        data?.style?.setProperty('--ag-data-color',this.constentStyleData.textColor)
        data?.style?.setProperty('font-family', this.constentStyleData.fontsFamily);
      }
      if(this.constentStyleData.accentColor || this.constentStyleData.fontsFamily) {
          // Loop through the elements and set styles
        const agHeaderElements = this.el.nativeElement.querySelectorAll('thead');
        agHeaderElements.forEach((element: HTMLElement) => {
          this.renderer.setStyle(element, 'background-color', this.constentStyleData.accentColor);
          this.renderer.setStyle(element, 'color', this.constentStyleData.textColor);
          this.renderer.setStyle(element, 'font-family', this.constentStyleData.fontsFamily);
        });
      }
      if(this.constentStyleData.textColor || this.constentStyleData.fontsFamily) {
        const agHeaderElements = this.el.nativeElement.querySelectorAll('.ag-header-cell-text');
          agHeaderElements.forEach((element: HTMLElement) => {
            this.renderer.setStyle(element, 'color', this.constentStyleData.textColor);
            this.renderer.setStyle(element, 'font-family', this.constentStyleData.fontsFamily);
          });
      }
    }
    // Do something with the data
  }
  onGridReady(params) {
    console.log("Grid ready:", params);
    // params.api.setDomLayout('normal');
    // params.api.sizeColumnsToFit();
    this.consentStyle()
  }

  consentStyle() {
    // this.constentStyleData = window.localStorage.getItem('theme') ? JSON.parse(window.localStorage.getItem('theme')) : '';
    // this.appTheme();
    console.log("set",this.constentStyleData)
    if(this.constentStyleData.textColor || this.constentStyleData.fontsFamily) {
      const agHeaderElements = this.el.nativeElement.querySelectorAll('.ag-header-cell-text');
      agHeaderElements.forEach((element: HTMLElement) => {
        this.renderer.setStyle(element, 'color', this.constentStyleData.textColor);
        this.renderer.setStyle(element, 'font-family', this.constentStyleData.fontsFamily);
      });

      const data = document.getElementById('agGrid') as HTMLElement
      data?.style?.setProperty('--ag-data-color',this.constentStyleData.textColor)
      data?.style?.setProperty('font-family', this.constentStyleData.fontsFamily);
    }
    if(this.constentStyleData.accentColor || this.constentStyleData.fontsFamily) {
      // Loop through the elements and set styles
      const agHeaderElements = this.el.nativeElement.querySelectorAll('.ag-header');
      agHeaderElements.forEach((element: HTMLElement) => {
        this.renderer.setStyle(element, 'background-color', this.constentStyleData.accentColor);
        this.renderer.setStyle(element, 'font-family', this.constentStyleData.fontsFamily);
      });
    }
  }
  loader() {
    return `<ngx-skeleton-loader></ngx-skeleton-loader>`
  }
  appTheme() {
    this.consentService.appTheme.subscribe((res)=>{
      this.constentStyleData = res
    })
  }
}
