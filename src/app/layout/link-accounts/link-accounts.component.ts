import { TitleCasePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit, ViewChild } from '@angular/core';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef } from 'ag-grid-community';
import { environment } from 'src/environments/environment';
// import { LicenseManager } from 'ag-grid-enterprise'
import * as moment from 'moment';
import { FipService } from 'src/app/service/FIP/fip.service';
import { CustomKeycloakService } from 'src/app/core/services/custom-keycloak.service';
import { Router } from '@angular/router';
import { DataSharingService } from 'src/app/service/data-sharing.service';
import { DeviceDetectorService } from 'ngx-device-detector';
import { linkedAccounts } from 'src/app/api-endpoints/fip-api-endpoints/fip-api-endpoints';
import { ConsentService } from 'src/app/service/consent.service';
import { GetTokenDataService } from 'src/app/service/get-token-data.service';

// LicenseManager.setLicenseKey("[TRIAL]_this_AG_Grid_Enterprise_key_( AG-043903 )_is_granted_for_evaluation_only___Use_in_production_is_not_permitted___Please_report_misuse_to_( legal@ag-grid.com )___For_help_with_purchasing_a_production_key_please_contact_( info@ag-grid.com )___All_Front-End_JavaScript_developers_working_on_the_application_would_need_to_be_licensed___This_key_will_deactivate_on_( 30 September 2023 )____[v2]_MTY5NjAyODQwMDAwMA==4a43d539f6521489ef3e796e6a5d1d09")


@Component({
  selector: 'app-link-accounts',
  templateUrl: './link-accounts.component.html',
  styleUrls: ['./link-accounts.component.scss']
})
export class LinkAccountsComponent implements OnInit{
  rowData = [];
  defaultColDef = {
    sortable: true,
    // filter: true,
    // enableRowGroup: true,
    flex: 1,
    minWidth: 170,
    resizable: true
  };
  gridOptions: object = {};
  pageSize = environment.default_page_size;
  filterParam = {
    suppressAndOrCondition: true, // Hide 'and'/'or' dropdown
  }
  enterpriseUser = environment.enterpriseUser
  constentStyleData;
  isLoggedin: boolean = false;
  isDesktopDevice: boolean = false;
  isMobile: boolean = false;
  isTablet: boolean = false;
  apiUrl = linkedAccounts;
  type = 'fipLinkAccounts';
  tableHeight = 50 //47;
  isOpenNavbar:boolean = false;
  @ViewChild('agGrid') agGrid: AgGridAngular; // Add this line to get a reference to the Ag-Grid
  columnDefs: ColDef[] = [
    { headerName: 'Customer id', field: 'customerId', filter: 'agTextColumnFilter', filterParams: this.filterParam,cellRenderer: this.consentId.bind(this)},
    { headerName: 'Account Number', field:'maskedAccNumber', filter:'agTextColumnFilter',filterParams: this.filterParam},
    { headerName: 'AA ID', field: 'aggregator_id', filter: 'agTextColumnFilter', filterParams: this.filterParam,cellRenderer: this.consentId.bind(this)},
    { headerName: 'Linked On', field: 'createdAt', filter: 'agDateColumnFilter', valueFormatter: this.dateValueFormatter.bind(this)},
    { headerName: 'Account type', field: 'accountType', filter: 'agTextColumnFilter',filterParams: this.filterParam,cellRenderer: this.allAccountType.bind(this)},
    {
      headerName: 'Status', field: 'status', cellRenderer: this.allConsentStatus.bind(this),
      cellClassRules: {
        'pending': params => params.value === 'DELINKED',
        'activeStatus': params => params.value === 'LINKED',
        // 'ready': params => params.value === 'READY',
        // 'expired': params => params.value === 'EXPIRED',
        // 'paused': params => params.value === 'PAUSED',
        // 'failed': params => params.value === 'FAILED',
        // 'revoked': params => params.value === 'REVOKED',
      }, filter: 'agTextColumnFilter', filterParams: this.filterParam
    }
  ];
  tokenData;
  constructor(
    private titlecasePipe: TitleCasePipe,
    private http: HttpClient,
    private fipService:FipService,
    private customKeycloakService: CustomKeycloakService,
    private router: Router,
    private dataService : DataSharingService,
    private deviceService: DeviceDetectorService,
    private consentService: ConsentService,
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
  
  getRowClass(params) {
    return params.node.hovered ? 'hovered-row' : '';
  }
  

  ngOnInit(): void { 
    this.tokenData = this.tokenService.getTokenData()
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    this.constentStyleData = window.localStorage.getItem('theme') ? JSON.parse(window.localStorage.getItem('theme')) : '';
    // this.dataService.showHeader(true,localStorage.getItem('username')); //<---
    this.dataService.showHeader(true,this.tokenData?.username);
    console.log("this.tokenData?.username--->",this.tokenData?.username);

    // this.customKeycloakService.isLoggedIn().then((response: boolean) => {
      this.isLoggedin = true;
    //   console.log("Logged in response:", response);
    //   if (response) {
    //   } else {
    //     localStorage.clear();
    //     this.router.navigate(['/auth/login']);
    //     // this.customKeycloakService.logout();
    //   }
    // }).catch((error) => {
    //   localStorage.clear();
    //   this.router.navigate(['/auth/login']);
    // })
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
   
    if(param && param?.value){
      const type = this.titlecasePipe.transform(param?.value.toString())
      return `${type}`
    }else {
      return `<span></span>`
    }
   
  }

  dateValueFormatter(params) {
    // Apply the DatePipe for date formatting    
    const date = params.value.split('T')[0];
    return moment(date).format('MMM DD, yyyy');
  }

  onGridReady(params) {
    console.log("Grid ready:", params);
    params.api.setServerSideDatasource(this.getDataSource());
  }

  private getDataSource() {
    const dataSource = {
      getRows: (params) => {
          console.log("params", params)
          // this.http.get<any[]>(`${environment.fipApiUrl}/api/fip/v1/accounts`)
          //   .subscribe(
          //     async (data: any) => {
          //       console.log("data", data)
          //       params.successCallback(data.result.data, data.result.totalCount);
          //     },
          //     (error: any) => {
          //       params.failCallback();
          //     }
          //   );
            this.fipService.getFipLinkedAccount().subscribe((res)=>{
              params.successCallback(res.result.data, res.result.totalCount);

            },() => {
              params.failCallback();
            })
      },
    };
    return dataSource;
  }

  handleActionButtonClick(env) {
    this.onGridReady(env);
  }

  consentId(param) {
    if(param.value != null) {
      const username = param.value ? param.value : '-';
      const firstletter = username.charAt(0).toUpperCase();
      return `<span class="displayCustomerId">${firstletter}</span>${param.value}`
    }else {
      return `-`
    }
  }

  allAccountType(params) {
    const details = this.titlecasePipe.transform(params?.value.toString());
    return details;
  }
}
