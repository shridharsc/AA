import { TitleCasePipe } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, ElementRef, OnInit, Renderer2, ViewChild } from '@angular/core';
import { ColDef } from 'ag-grid-community';
import { environment } from 'src/environments/environment';
import { AgGridAngular } from 'ag-grid-angular';
import { AggregatorActionButtonComponent } from '../aggregator-action-button/aggregator-action-button.component';
import { ConsentService } from 'src/app/service/consent.service';
import { DeviceDetectorService } from 'ngx-device-detector';
import { DataSharingService } from 'src/app/service/data-sharing.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { GetTokenDataService } from 'src/app/service/get-token-data.service';
import { aggregators } from 'src/app/api-endpoints/api-endpoints';


// LicenseManager.setLicenseKey("[TRIAL]_this_AG_Grid_Enterprise_key_( AG-043903 )_is_granted_for_evaluation_only___Use_in_production_is_not_permitted___Please_report_misuse_to_( legal@ag-grid.com )___For_help_with_purchasing_a_production_key_please_contact_( info@ag-grid.com )___All_Front-End_JavaScript_developers_working_on_the_application_would_need_to_be_licensed___This_key_will_deactivate_on_( 30 September 2023 )____[v2]_MTY5NjAyODQwMDAwMA==4a43d539f6521489ef3e796e6a5d1d09")

@Component({
  selector: 'app-account-aggregator',
  templateUrl: './account-aggregator.component.html',
  styleUrls: ['./account-aggregator.component.scss']
})
export class AccountAggregatorComponent implements OnInit {
  rowData = [];
  defaultColDef = {
    sortable: true,
    flex: 1,
    minWidth: 170,
    resizable: true
  };
  gridOptions: object = {};
  pageSize = environment.default_page_size;
  filterParam = {
    suppressAndOrCondition: true, // Hide 'and'/'or' dropdown
  }
  constentStyleData;
  components: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    [p: string]: any;
  } = {
      medalRenderer: AggregatorActionButtonComponent,
    };
  rowHeight = 60;
  type = 'aggregator';
  apiUrl = `${environment.apiSixUrl}${environment.commonUrl}/aggregators`;//NOT IN USE MAY BE
  // apiUrl = `${environment.authServerUrl}/api/resource-server/home?targetPath=/api/fiu/v1/aggregators`;//NOT IN USE MAY BE //REMOVEAUTH
  enterpriseUser = environment.enterpriseUser
  @ViewChild('agGrid') agGrid: AgGridAngular; // Add this line to get a reference to the Ag-Grid
  tableHeight = 48;
  columnDefs: ColDef[] = [
    { headerName: 'Aggregator', field: 'aggregator_id', filter: 'agTextColumnFilter', filterParams: this.filterParam, cellRenderer: this.aggregatorname.bind(this), minWidth: 350 },
    { headerName: 'Base url', field: 'base_url', filter: 'agTextColumnFilter', filterParams: this.filterParam },
    // {
    //   headerName: 'Status', field: 'status', cellRenderer: this.allConsentStatus.bind(this),
    //   cellClassRules: {
    //     'pending': params => params.value === 'BLOCKED',
    //     'activeStatus': params => params.value === 'ACTIVE',
    //   }, filter: 'agTextColumnFilter', filterParams: this.filterParam
    // },
    {
      headerName: 'Actions', field: 'Actions',
      cellRenderer: AggregatorActionButtonComponent,
      cellRendererParams: {
        context: this.handleActionButtonClick.bind(this),
      },
      minWidth: 350
    },
  ];
  isMobile: boolean;
  isTablet : boolean;
  isDesktopDevice: boolean;
  isLoggedin:boolean = false;
  isOpenNavbar:boolean = false;
  tokenData;
  constructor(
    private titlecasePipe: TitleCasePipe,
    private http: HttpClient,
    private el: ElementRef,
    private renderer: Renderer2,
    private consentService: ConsentService,
    private deviceService: DeviceDetectorService,
    private dataService : DataSharingService,
    private snackbar: MatSnackBar,
    private tokenService : GetTokenDataService,

  ) {
    this.gridOptions = {
      cacheBlockSize: environment.default_page_size,
      rowModelType: 'serverSide',
      suppressServerSideInfiniteScroll: "partial",
      suppressHorizontalScroll: true,
      enableRangeSelection: true,
      enableCharts: true,
      animateRows: true
    }
  }

  ngOnInit(): void {
    this.tokenData = this.tokenService.getTokenData();
    this.constentStyleData = window.localStorage.getItem('theme') ? JSON.parse(window.localStorage.getItem('theme')) : '';
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    console.log("isMobile",this.isMobile)
      this.isLoggedin = true;
   
    // this.dataService.showHeader(true,localStorage.getItem('username')) //<---
    this.dataService.showHeader(true,this.tokenData?.username);

    this.consentService.branding.subscribe((res)=>{ 
      console.log("res---->",res)
      if(res === 'open') {
        this.isOpenNavbar = true;
      }else {
        this.isOpenNavbar = false;
      }
    })
  }

  allConsentStatus(param) {

    if (param && param?.value) {
      const type = this.titlecasePipe.transform(param?.value.toString())
      return `${type}`
    } else {
      return `<span></span>`
    }

  }

  aggregatorname(param) {
    console.log("param",param)
    let Name
    if(param?.data?.displayName) {
      Name = this.titlecasePipe.transform(param?.data?.displayName.toString())
    }else {
      Name = '-'
    }
    
    return `<img style="width: 30px;height: 30px;margin-right: 15px;vertical-align: middle;margin-top: 10px;" src=${param?.data?.image_url} /><span style="position: absolute;top: -2px;font-size: 16px;vertical-align: super;">${Name}</span> <span style="position: absolute;top: 18px;color: #777980;font-size: 14px;" class="truncat">${param?.data?.handle}</span>`
  }

  onGridReady(params) {
    console.log("Grid ready:", params);
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${localStorage.getItem('token')}`,
      'permissions': `['home:read']`
    });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    this.http.get<any[]>(`${environment.apiSixUrl}${environment.commonUrl}${aggregators}`, { headers }) //CHNAGE FOR VERSION '/api/fiu/v1/aggregators'
    // this.http.get<any[]>(`${environment.authServerUrl}/api/resource-server/home?targetPath=${aggregators}`, { headers }) //CHNAGE FOR VERSION '/api/fiu/v1/aggregators' //REMOVE AUTH
      .subscribe(
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        async (data: any) => {
          console.log("data", data)
          params.api!.setRowData(data.result.data, data.result.totalCount);
        },
        (error) => {
          params.failCallback();
          this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
            duration: 5000
          });
        }
      );
  }



  handleActionButtonClick(env) {
    console.log("handleCellRendererData", env)
    this.onGridReady(env);
  }

  consentStyle() {
   
    console.log("set", this.constentStyleData)
    if (this.constentStyleData.textColor || this.constentStyleData.fontsFamily) {
      const agHeaderElements = this.el.nativeElement.querySelectorAll('.ag-header-cell-text');
      agHeaderElements.forEach((element: HTMLElement) => {
        this.renderer.setStyle(element, 'color', this.constentStyleData.textColor);
        this.renderer.setStyle(element, 'font-family', this.constentStyleData.fontsFamily);
      });

      const data = document.getElementById('agGrid') as HTMLElement
      data?.style?.setProperty('--ag-data-color', this.constentStyleData.textColor)
      data?.style?.setProperty('font-family', this.constentStyleData.fontsFamily);
    }
    if (this.constentStyleData.accentColor || this.constentStyleData.fontsFamily) {
      // Loop through the elements and set styles
      const agHeaderElements = this.el.nativeElement.querySelectorAll('.ag-header');
      agHeaderElements.forEach((element: HTMLElement) => {
        this.renderer.setStyle(element, 'background-color', this.constentStyleData.accentColor);
        this.renderer.setStyle(element, 'font-family', this.constentStyleData.fontsFamily);
      });
    }
  }

}
