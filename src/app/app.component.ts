import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CustomKeycloakService } from './core/services/custom-keycloak.service';
import { DataSharingService } from './service/data-sharing.service';
import { ConsentService } from './service/consent.service';
import { DeviceDetectorService } from 'ngx-device-detector';
import { ActivatedRoute } from '@angular/router';
// import { LicenseManager } from 'ag-grid-enterprise'

// LicenseManager.setLicenseKey("[TRIAL]_this_AG_Grid_Enterprise_key_( AG-048514 )_is_granted_for_evaluation_only___Use_in_production_is_not_permitted___Please_report_misuse_to_( legal@ag-grid.com )___For_help_with_purchasing_a_production_key_please_contact_( info@ag-grid.com )___All_Front-End_JavaScript_developers_working_on_the_application_would_need_to_be_licensed___This_key_will_deactivate_on_( 30 November 2023 )____[v2]_MTcwMTMwMjQwMDAwMA==3a47625d2e0529ecda3d7731f0725d5f")


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
  title = 'consent-management';
  isExpanded = true;
  showSubmenu: boolean = false;
  isShowing = false;
  showSubSubMenu: boolean = false;
  username: string = '-';
  firstletter: string;
  loggedIn: boolean ;
  constentStyleData;
  isDesktopDevice: boolean;
  isTablet: boolean;
  imageLink;
  isMobile: boolean = false;
  getfiTypes;
  brandingData;
  isConsentGeneration:boolean = false;
  constructor(
    private customKeycloakService: CustomKeycloakService,
    private dataService : DataSharingService, private cdr: ChangeDetectorRef,private consentService: ConsentService,
    private deviceService: DeviceDetectorService,
    private route: ActivatedRoute
  ) {  }
  ngOnInit(): void {
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isTablet = this.deviceService.isTablet();
    this.isMobile = this.deviceService.isMobile();
    // this.constentStyleData = window.localStorage.getItem('theme') ? JSON.parse(window.localStorage.getItem('theme')) : '';
    localStorage.removeItem('theme');
    window.addEventListener('message', this.receiveMessageFromParent.bind(this));
    this.dataService.loggedInSubject.subscribe((value)=> {
      console.log("bs",value);
      this.loggedIn= value
      this.cdr.detectChanges();
      if(value === true) {
        // this.brandingData = window.localStorage.getItem('theme') ? JSON.parse(window.localStorage.getItem('theme')) : '';
        if(this.brandingData === '') {
          // this.appTheme();
        }else {
          this.consentService.appTheme.next(this.brandingData);
        }
        this.constentStyleData = window.localStorage.getItem('fiTypes') ? JSON.parse(window.localStorage.getItem('fiTypes')) : '';
        if(this.constentStyleData === '') {
          this.fiType();
        }
      }
    })
    this.dataService.loggedInName.subscribe((value)=> {
      this.firstletter= value.charAt(0).toUpperCase();
      this.cdr.detectChanges();
    })
    this.route.queryParams
    .subscribe(params => {
      if (params['sessionid']) {
        this.isConsentGeneration = true;
      }
    });
  }

  appTheme() {
    this.consentService.getUpdateBranding().subscribe((res)=>{
      this.constentStyleData = res?.result?.data[0]?.branding_config;
      this.imageLink = res?.result?.data[0]?.branding_config.imageLink
      if (res?.result?.data[0]?.branding_config.body) {
        res.result.data[0].branding_config.body["imageLink"] = this.imageLink;
      }
      window.localStorage.setItem('theme',JSON.stringify(res?.result?.data[0]?.branding_config))
      this.consentService.appTheme.next(res?.result?.data[0]?.branding_config)
    },(err)=>{
      return err
    })
  }

  mouseenter() {
    // if (!this.isExpanded) {
    //   this.isShowing = true;
    // }
  }

  mouseleave() {
    // if (!this.isExpanded) {
    //   this.isShowing = false;
    // }
  }
  logout() {
    this.customKeycloakService.logout();
    if (this.customKeycloakService.keycloakInstance.getKeycloakInstance()) {
      // this.customKeycloakService.keycloakInstance.logout('http://localhost:4200');
      // this.route.navigate(['']);
    } else {
      // this.route.navigate(['']);
    }
  }
  onClick() {
    console.log("onClick function")
    this.dataService.emitClickEvent()
  }

  receiveMessageFromParent(event: MessageEvent) {
    // Access the received data
    if (event.data && event.data !== 'supported' && event.data !== 'unsupported' && event.data !== 'unchanged' && event.data?.type !== "webpackOk" && event.data?.type !== "webpackClose") {
      const serializedData = event.data;
      try {
        if (serializedData) {
            this.constentStyleData = JSON.parse(serializedData);
            console.log("this.constentStyleData--->",this.constentStyleData)
            if(this.constentStyleData.imageLink) {
              this.imageLink = this.constentStyleData.imageLink
            }
        }
      } catch (error) {
          console.error('Error parsing JSON:', error);
          // Handle the error as needed
      }
      console.log("this.constentStyleData",this.constentStyleData)
    }
  }

  fiType() {
    this.consentService.getAllFiTypes().subscribe((res)=> {
      this.getfiTypes = res.result.data;
      localStorage.setItem('fiTypes', JSON.stringify(this.getfiTypes));
    },(error) => {
      console.log("error", error);
    })
  }
}