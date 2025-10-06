
import { Component, ElementRef, OnInit, Renderer2, TemplateRef, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort, } from '@angular/material/sort';
import { Subscription } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ConsentService } from '../../service/consent.service';
import { FormControl } from '@angular/forms';
import * as moment from 'moment';
import { Router } from '@angular/router';
import { ConsentActionButtonComponent } from '../../shared/consent-action-button/consent-action-button.component';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef, GridApi, SideBarDef } from 'ag-grid-community';
import { TitleCasePipe } from '@angular/common';
import { DataSharingService } from 'src/app/service/data-sharing.service';
import { DeviceDetectorService } from 'ngx-device-detector';
import { GetTokenDataService } from 'src/app/service/get-token-data.service';

// LicenseManager.setLicenseKey("[TRIAL]_this_AG_Grid_Enterprise_key_( AG-043903 )_is_granted_for_evaluation_only___Use_in_production_is_not_permitted___Please_report_misuse_to_( legal@ag-grid.com )___For_help_with_purchasing_a_production_key_please_contact_( info@ag-grid.com )___All_Front-End_JavaScript_developers_working_on_the_application_would_need_to_be_licensed___This_key_will_deactivate_on_( 30 September 2023 )____[v2]_MTY5NjAyODQwMDAwMA==4a43d539f6521489ef3e796e6a5d1d09")
@Component({
  selector: 'app-consent-management',
  templateUrl: './consent-management.component.html',
  styleUrls: ['./consent-management.component.scss']
})
export class ConsentManagementComponent implements OnInit {
  data;

  resultsLength = 0;
  isLoadingResults = true;
  isRateLimitReached = false;
  pageSize = environment.default_page_size;
  searchQuery: string;
  searchBox = new FormControl;
  filteredData = [];
  fitypeFilterQuery: string;
  consentStatusFilterQuery: string;
  fitype;
  status;
  aggregate;
  Atypes = [];
  startDate;
  fitypes = ['DEPOSIT', 'SIP', 'RECURRING DEPOSIT'];
  consentStatus = ['Active', 'Pending', 'Revoked', 'Paused', 'Rejected', 'Expired'];
  filterCount = 0;
  fiTypeCount = 0;
  statusCount = 0;
  showFilter: boolean = false;
  menuType = 'consent';
  isOpenNavbar:boolean = false;
  
  getAllConsentsSubscription: Subscription;
  getConsentByIdSubscription: Subscription;
  raiseFIrequestSubscription: Subscription;
  chipList = [];
  consentStartDate;
  consentEndDate;
  consentExpiryStartDate;
  consentExpiryEndDate;
  constentStyleData;
  filterParam = {
    suppressAndOrCondition: true, // Hide 'and'/'or' dropdown
  }
  tokenData;
  columnDefs: ColDef[]
  datefilter =  {
    suppressAndOrCondition:true,
    comparator: (filterLocalDateAtMidnight, cellValue: string) => {
      const filterDate = filterLocalDateAtMidnight.toLocaleDateString();
      const cellDate = new Date(cellValue).toLocaleDateString();      
      if(filterDate === cellDate){
        return 0;
      }
      else{
        return 1;
      }
      
    }
  }
 
  fiuColumnDefs: ColDef[] = [
    
    { headerName : 'Group' , field: 'group' ,filter: 'agTextColumnFilter',filterParams: this.filterParam, minWidth: 100 },
    { headerName: 'Customer ID', field: 'customer_id', filter: 'agTextColumnFilter', filterParams: this.filterParam, cellRenderer: this.consentId.bind(this) },
    { headerName: 'Customer Reference', field: 'customer_ref', filter: 'agTextColumnFilter', filterParams: this.filterParam ,cellRenderer: this.bindCustomerRef.bind(this),minWidth: 140},
    { headerName: 'Consent Handle', field: 'consent_handle', filter: 'agTextColumnFilter', filterParams: this.filterParam },
    {
      headerName: 'Status', field: 'consent_status', cellRenderer: this.allConsentStatus.bind(this),
      cellClassRules: {
        'pending text-center': params => params.value === 'PENDING',
        'activeStatus text-center': params => params.value === 'ACTIVE',
        'readyConsentStatus text-center': params => params.value === 'READY',
        'expired text-center': params => params.value === 'EXPIRED',
        'paused text-center': params => params.value === 'PAUSED',
        'failed text-center': params => params.value === 'FAILED',
        'revoked text-center': params => params.value === 'REVOKED',
      }, filter: 'agTextColumnFilter', filterParams: this.filterParam,minWidth: 130
    },
    { headerName: 'Consent Generation Date', field: 'timestamp', valueFormatter: this.dateValueFormatter.bind(this), filter: 'agDateColumnFilter', filterParams:this.datefilter ,minWidth: 130},
    { headerName: 'Consent Start Date', field: 'consent_start', valueFormatter: this.dateValueFormatter.bind(this), filter: 'agDateColumnFilter',filterParams:this.datefilter,minWidth: 130},
    {
      headerName: 'Consent Expiry Date',
      field: 'consent_expiry',
      valueFormatter: this.dateValueFormatter.bind(this),
      filter: 'agDateColumnFilter',
      filterParams:this.datefilter,
    },    
    {
      headerName: 'Fi Request Status', field: 'firequest_status', cellRenderer: this.allConsentStatus.bind(this),
      cellClassRules: {
        'pending text-center': params => params.value === 'PENDING',
        'activeStatus text-center': params => params.value === 'DONE',
      }, filter: 'agTextColumnFilter', filterParams: this.filterParam
    },
    // { headerName: 'Consent Type', field: 'consent_types', valueFormatter: this.ValueFormatter.bind(this) },//filter: 'agTextColumnFilter',filterParams:this.filterParam
    { headerName: 'FI Type', field: 'fi_types', valueGetter: this.fiTypeValueGetter.bind(this),
      cellRenderer: this.fiTypeIconCellRenderer.bind(this),width: 90,cellClassRules: {'text-center': params => params.value} },
    
    {
      headerName: 'Actions', field: 'Actions', width: 50,
      cellRenderer: ConsentActionButtonComponent,
      sortable: false
    }
  ];
  fipColumnDefs: ColDef[] = [
    { headerName: 'Customer ID', field: 'Customer.id', filter: 'agTextColumnFilter', filterParams: this.filterParam, cellRenderer: this.consentId.bind(this) },
    { 
      headerName: 'Consent Start Date', 
      field: 'consentStart', 
      valueFormatter: this.dateValueFormatter.bind(this), 
      filter: 'agDateColumnFilter', 
      filterParams: this.datefilter 
    },
    { 
      headerName: 'Consent Expiry Date', 
      field: 'consentExpiry', 
      valueFormatter: this.dateValueFormatter.bind(this), 
      filter: 'agDateColumnFilter', 
      filterParams: this.datefilter 
    },
    { headerName: 'Consent Type', field: 'consentTypes', valueFormatter: this.ValueFormatter.bind(this) },//filter: 'agTextColumnFilter',filterParams:this.filterParam
    { headerName: 'FI Type', field: 'fiTypes', cellRenderer: this.fiTypeIcon.bind(this),width: 90 },
    
    {
      headerName: 'Status', field: 'status', cellRenderer: this.allConsentStatus.bind(this),
      cellClassRules: {
        'pending': params => params.value === 'PENDING',
        'activeStatus': params => params.value === 'ACTIVE',
        'ready': params => params.value === 'READY',
        'expired': params => params.value === 'EXPIRED',
        'paused': params => params.value === 'PAUSED',
        'failed': params => params.value === 'FAILED',
        'revoked': params => params.value === 'REVOKED',
      }, filter: 'agTextColumnFilter', filterParams: this.filterParam
    },
    
  ];
  components: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    [p: string]: any;
  } = {
      medalRenderer: ConsentActionButtonComponent,
    };

  rowData = [];
  defaultColDef = {
    sortable: true,
    
    flex: 1,
    minWidth: 170,
    resizable: true
  };
  apiUrl = environment.cubeUrl;
  gridOptions;
  info;
  gridApi: GridApi;
  isLoggedin: boolean = false;
  getfiTypes = []
  realmName = [
    {value: 'realm',relmname: 'realm'},
    {value: 'realm-test', relmname: 'realm-test'},
    {value: 'sandbox', relmname: 'sandbox'}
  ];
  public sideBar: SideBarDef | string | string[] | boolean | null = 'columns';
  @ViewChild('agGrid') agGrid: AgGridAngular; // Add this line to get a reference to the Ag-Grid

  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  @ViewChild('filters') filters: TemplateRef<any>;
  selectedImageURL;
  type = 'consent';
  enterpriseUser = environment.enterpriseUser
  tableHeight = 50 //47;
  isDesktopDevice: boolean = false;
  isMobile: boolean = false;
  isTablet: boolean = false;
  constructor(
    
    private consentService: ConsentService,
    private dialog: MatDialog,
    
    private router: Router,
    private titlecasePipe: TitleCasePipe,
    private dataService : DataSharingService,
    private el: ElementRef,
    private renderer: Renderer2,
    private deviceService: DeviceDetectorService,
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
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    if (this.router.url.includes('fiu')) {
      this.columnDefs = this.fiuColumnDefs
    } else {
      this.type = 'consentFip'      
      this.columnDefs = this.fipColumnDefs
    }
      this.isLoggedin = true;
      this.getfiTypes = localStorage.getItem('fiTypes') ? JSON.parse(localStorage.getItem('fiTypes')) : [];
    // this.dataService.showHeader(true,localStorage.getItem('username')) //<---
    this.dataService.showHeader(true,this.tokenData?.username)

    this.consentStyle();

    this.consentService.branding.subscribe((res)=>{ 
      if(res === 'open') {
        this.isOpenNavbar = true;
      }else {
        this.isOpenNavbar = false;
      }
    })
  }

  consentStyle() {
   
    if(this.constentStyleData?.body?.textColor || this.constentStyleData?.body?.fontsFamily) {
      const agHeaderElements = this.el.nativeElement.querySelectorAll('.ag-header-cell-text');
      agHeaderElements.forEach((element: HTMLElement) => {
        this.renderer.setStyle(element, 'color', this.constentStyleData?.body?.textColor);
        this.renderer.setStyle(element, 'font-family', this.constentStyleData?.body?.fontsFamily);
      });

      const data = document.getElementById('agGrid') as HTMLElement
      data?.style?.setProperty('--ag-data-color',this.constentStyleData?.body?.textColor)
      data?.style?.setProperty('font-family', this.constentStyleData?.body?.fontsFamily);
    }
    if(this.constentStyleData?.body?.accentColor || this.constentStyleData?.body?.fontsFamily) {
      // Loop through the elements and set styles
      const agHeaderElements = this.el.nativeElement.querySelectorAll('.ag-header');
      agHeaderElements.forEach((element: HTMLElement) => {
        this.renderer.setStyle(element, 'background-color', this.constentStyleData?.body?.accentColor);
        this.renderer.setStyle(element, 'font-family', this.constentStyleData?.body?.fontsFamily);
      });
    }
  }

  selectFItype(fitype) {
    this.fiTypeCount = 1;
    this.filterCount = this.fiTypeCount + this.statusCount;
    this.fitypeFilterQuery = fitype;
    this.chipList.push(fitype);
  }
  selectConsentStatus(status) {
    this.statusCount = 1;
    this.filterCount = this.fiTypeCount + this.statusCount;
    this.consentStatusFilterQuery = status;
    this.chipList.push(status)
  }

  applyFilter() {
    this.dialog.closeAll();
  }

  clearSelection() {
    this.fitype = '';
    this.status = '';
    this.consentStartDate = '';
    this.consentEndDate = '';
    this.consentExpiryStartDate = '';
    this.consentExpiryEndDate = '';
    this.fiTypeCount = this.statusCount = this.filterCount = 0;
    this.fitypeFilterQuery = this.fitype.value;
    this.consentStatusFilterQuery = this.status.value;
    this.chipList = [];
  }

  StartDate(start, end) {
    if (start.value && end.value) {
      const startDate = 'consent start Date'
      this.chipList.push(startDate)
    }
    this.data = this.data.filter((res) => {
      if (moment(new Date(res.consentStart)).format('DD/MM/YYYY') > start.value && moment(new Date(res.consentStart)).format('DD/MM/YYYY') < end.value) {
        return res
      }
    })
  }

  ExpiryDate(start, end) {
    if (start.value && end.value) {
      const startDate = 'consent expiry Date'
      this.chipList.push(startDate)
    }
    this.data = this.data.filter((res) => {
      if (moment(new Date(res.consentExpiry)).format('DD/MM/YYYY') > start.value && moment(new Date(res.consentExpiry)).format('DD/MM/YYYY') < end.value) {
        return res
      }
    })
  }

  dateValueFormatter(params) {
    // Apply the DatePipe for date formatting    
    const date = params?.value?.split('T')[0];
    return moment(date).format('MMM DD, yyyy');
  }

  allConsentStatus(param) {
    if(param.value) {
      const type = this.titlecasePipe.transform(param.value.toString())
      return `${type}`
    }else {
      return '-';
    }
  }

  ValueFormatter(param) {
    if(param.value) {
      const type = param.value.toString()
      return type.toLowerCase();
    }else {
      return '-';
    }
  }
  fiTypeIcon(param){
    console.log("param12--->",param)
    const type = param.value.toString();
    const selectedObject = this.getfiTypes.find(item => item.value === type);
    if (selectedObject) {
      this.selectedImageURL = selectedObject.image_url;
    }
    if(type === 'TERM-DEPOSIT') {
      const selectedObject = this.getfiTypes.find(item => item.value === 'TERM_DEPOSIT');
      if (selectedObject) {
        this.selectedImageURL = selectedObject.image_url;
      }
    }
    let typeClass = '';
    switch (type) {
      case 'SIP':
        typeClass = 'sip';
        break;
      case 'RECURRING_DEPOSIT':
        typeClass = 'rDeposit';
        break;
      case 'DEPOSIT':
        typeClass = 'deposit';
        break;
      case 'TERM_DEPOSIT':
        typeClass = 'teamDeposit';
        break;
      case 'TERM-DEPOSIT':
          typeClass = 'teamDeposit';
          break;
      case 'GOVT_SECURITIES':
        typeClass = 'govSecurity';
        break;
      case 'CIS':
        typeClass = 'cis';
        break;
      case 'CP':
        typeClass = 'cp';
        break;
      case 'EQUITIES':
        typeClass = 'equities';
        break;
      case 'BONDS':
        typeClass = 'bonds';
        break;
      case 'REIT':
        typeClass = 'reit';
        break;
      case 'DEBENTURES':
        typeClass = 'debentures';
        break;
      case 'MUTUAL_FUNDS':
        typeClass = 'mutualFunds';
        break;
      case 'ETF':
        typeClass = 'etf';
        break;
      case 'IDR':
        typeClass = 'idr';
        break;
      case 'AIF':
        typeClass = 'aif';
        break;
      case 'INSURANCE_POLICIES':
        typeClass = 'insurance';
        break;
      case 'NPS':
        typeClass = 'nps';
        break;
      case 'INVIT':
        typeClass = 'invit';
        break;
      case 'OTHER':
        typeClass = 'other';
        break;
      default:
        typeClass = '';
        break;
    }

    return `
    <span style="
    display: inline-flex;
    padding: 1px 15px;
    margin-right: 5px;
    background-color: #DFDFDF;
    border-radius: 15px;
    color: #1D1B4B;
    line-height: 26px;
    margin-top: 15px;"
    class="${typeClass}"
    >
    <img style="margin-right: 5px;width: 20px;height: 20px;margin-top: 3px;" src="${this.selectedImageURL}" alt="Selected Image">
    <span>${type.toLowerCase().replace(/_/g, ' ')}</span>
    </span>
    `
  }
  consentId(param) {
    const username = param.value ? param.value : '-';
    const firstletter = username.charAt(0).toUpperCase();
    return `<span class="displayCustomerId">${firstletter}</span>${param.value}`
  }

  bindCustomerRef(param) {
     if(param.value) {
      const type = param.value
      return `${type}`
    }else {
      return '-';
    }
  }
  fiTypeValueGetter(params) {
    console.log("params in valueGetter--->", params);
  
    const fiTypesValue = params.data && params.data.fi_types ? params.data.fi_types.toString() : '';
  
    // Initialize selectedImageURL (important)
    let selectedImageURL = '';
  
    if (!fiTypesValue) {
      return {
        type: '', // Or some default value if fiTypes is missing
        imageUrl: '',
        typeClass: ''
      };
    }
  
    let selectedObject = this.getfiTypes.find(item => item.value === fiTypesValue);
    if (selectedObject) {
      selectedImageURL = selectedObject.image_url;
    }
  
    // Special case for TERM-DEPOSIT
    if (fiTypesValue === 'TERM-DEPOSIT') {
      selectedObject = this.getfiTypes.find(item => item.value === 'TERM_DEPOSIT');
      if (selectedObject) {
        selectedImageURL = selectedObject.image_url;
      }
    }
  
    let typeClass = '';
    switch (fiTypesValue) {
      case 'SIP':
        typeClass = 'sip';
        break;
      case 'RECURRING_DEPOSIT':
        typeClass = 'rDeposit';
        break;
      case 'DEPOSIT':
        typeClass = 'deposit';
        break;
      case 'TERM_DEPOSIT':
        typeClass = 'teamDeposit';
        break;
      case 'TERM-DEPOSIT':
        typeClass = 'teamDeposit';
        break;
      case 'GOVT_SECURITIES':
        typeClass = 'govSecurity';
        break;
      case 'CIS':
        typeClass = 'cis';
        break;
      case 'CP':
        typeClass = 'cp';
        break;
      case 'EQUITIES':
        typeClass = 'equities';
        break;
      case 'BONDS':
        typeClass = 'bonds';
        break;
      case 'REIT':
        typeClass = 'reit';
        break;
      case 'DEBENTURES':
        typeClass = 'debentures';
        break;
      case 'MUTUAL_FUNDS':
        typeClass = 'mutualFunds';
        break;
      case 'ETF':
        typeClass = 'etf';
        break;
      case 'IDR':
        typeClass = 'idr';
        break;
      case 'AIF':
        typeClass = 'aif';
        break;
      case 'INSURANCE_POLICIES':
        typeClass = 'insurance';
        break;
      case 'NPS':
        typeClass = 'nps';
        break;
      case 'INVIT':
        typeClass = 'invit';
        break;
      case 'OTHER':
        typeClass = 'other';
        break;
      default:
        typeClass = '';
        break;
    }
  
    return {
      type: fiTypesValue,
      imageUrl: selectedImageURL,
      typeClass: typeClass // Add the typeClass to be used in cellRenderer
    };
  }
  
  fiTypeIconCellRenderer(params) {
    console.log("params in cellRenderer--->", params);
  
    const type = params.value.type; // Access the type from the valueGetter result
    const imageUrl = params.value.imageUrl; // Access the image URL
    const typeClass = params.value.typeClass; // Access the typeClass
  
    if (!type) {
      return ''; // Handle the case where there's no data
    }
  
    return `
      <span style="
        display: inline-flex;
        padding: 1px 15px;
        margin-right: 5px;
        background-color: #DFDFDF;
        border-radius: 15px;
        color: #1D1B4B;
        line-height: 26px;
        margin-top: 15px;"
        class="${typeClass}"
      >
        <img style="margin-right: 5px;width: 20px;height: 20px;margin-top: 3px;" src="${imageUrl}" alt="Selected Image">
        <span>${type.toLowerCase().replace(/_/g, ' ')}</span>
      </span>
    `;
  }
  
}

