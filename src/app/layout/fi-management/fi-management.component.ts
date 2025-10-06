import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSort, } from '@angular/material/sort';
import { Subscription } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ConsentService } from '../../service/consent.service';
import { saveAs } from 'file-saver';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import * as moment from 'moment';
import { ColDef, GridApi, SideBarDef } from 'ag-grid-community';
import { FiActionButtonComponent } from '../../shared/fi-action-button/fi-action-button.component';
import { AgGridAngular } from 'ag-grid-angular';
import { Router } from '@angular/router';
import { TitleCasePipe } from '@angular/common';
import { DataSharingService } from 'src/app/service/data-sharing.service';
import { DeviceDetectorService } from 'ngx-device-detector';
import { GetTokenDataService } from 'src/app/service/get-token-data.service';


// LicenseManager.setLicenseKey("[TRIAL]_this_AG_Grid_Enterprise_key_( AG-043903 )_is_granted_for_evaluation_only___Use_in_production_is_not_permitted___Please_report_misuse_to_( legal@ag-grid.com )___For_help_with_purchasing_a_production_key_please_contact_( info@ag-grid.com )___All_Front-End_JavaScript_developers_working_on_the_application_would_need_to_be_licensed___This_key_will_deactivate_on_( 30 September 2023 )____[v2]_MTY5NjAyODQwMDAwMA==4a43d539f6521489ef3e796e6a5d1d09")
@Component({
  selector: 'app-fi-management',
  templateUrl: './fi-management.component.html',
  styleUrls: ['./fi-management.component.scss']
})
export class FiManagementComponent implements OnInit {

  data;

  resultsLength = 0;
  isLoadingResults = true;
  isRateLimitReached = false;
  pageSize = environment.default_page_size;
  searchQuery: string;
  searchBox = new FormControl;
  filteredData;
  fiStatusFilterQuery: string;
  fitype;
  status;
  fitypes = ['DEPOSIT', 'SIP', 'RECURRING DEPOSIT'];
  fiStatus = ['Active', 'Pending', 'Revoked', 'Paused', 'Rejected', 'Expired'];
  filterCount = 0;
  statusCount = 0;
  showFilter: boolean = false;
  aggregate;
  Atypes = [];
  startDate;
  chipList = [];
  fiStartDate;
  fiEndDate;
  fiExpiryStartDate;
  fiExpiryEndDate;
  fitypeFilterQuery: string;
  
  getAllFIdataSubscription: Subscription;
  downloadFIdataSubscription: Subscription;
  downloadPdfFIdataSubscription: Subscription;
  constentStyleData;
  filterParam = {
    suppressAndOrCondition: true, // Hide 'and'/'or' dropdown
  }
  columnDefs: ColDef[];
  datefilter =  {
    suppressAndOrCondition:true,
    comparator: (filterLocalDateAtMidnight, cellValue: string) => {
      const filterDate = filterLocalDateAtMidnight.toLocaleDateString();
      const cellDate = new Date(cellValue).toLocaleDateString();

      console.log("Filtered Date: ", filterDate, " cellValue: ", cellDate);      
      if(filterDate === cellDate){
        return 0;
      }
      else{
        return 1;
      }
      
    }
  }
  components: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    [p: string]: any;
  } = {
      medalRenderer: FiActionButtonComponent,
    };

  rowData = [];
  defaultColDef = {
    sortable: true,
    filter: true,
    flex: 1,
    minWidth: 170,
    resizable: true
  };
  gridOptions: object = {}
  info;
  gridApi: GridApi;
  public sideBar: SideBarDef | string | string[] | boolean | null = 'columns';
  @ViewChild('agGrid') agGrid: AgGridAngular; // Add this line to get a reference to the Ag-Grid
  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  @ViewChild('filters') filters: TemplateRef<any>;
  isLoggedin: boolean = false;
  type = 'FI'
  apiUrl= environment.cubeUrl;
  enterpriseUser = environment.enterpriseUser;
  tableHeight = 50 //45;
  isDesktopDevice: boolean = false;
  isMobile: boolean = false;
  isTablet: boolean = false;
  isOpenNavbar:boolean = false;
  isSpinner:boolean = false;
  tokenData;
  constructor(
    private snackbar: MatSnackBar,
    private consentService: ConsentService,
    private dialog: MatDialog,
    private router: Router,
    private titlecasePipe: TitleCasePipe,
    private dataService : DataSharingService,
    private deviceService: DeviceDetectorService,
    private tokenService : GetTokenDataService,

  ) {
    this.gridOptions = {
      cacheBlockSize: environment.default_page_size,
      rowModelType: 'serverSide',
      suppressServerSideInfiniteScroll: 'partial',
      suppressHorizontalScroll: true,
      enableRangeSelection: true,
      enableCharts: true,
      animateRows: true
    }
  }

  ngOnInit(): void {
    this.tokenData = this.tokenService.getTokenData()
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    if (this.router.url.includes('fiu')) {
      this.columnDefs = [
              { headerName : 'Group' , field: 'group' ,filter: 'agTextColumnFilter',filterParams: this.filterParam,minWidth: 100},
              { headerName: 'Customer ID', field: 'customer_id', filter: 'agTextColumnFilter', filterParams: this.filterParam,  valueGetter: this.consentIdValueGetter.bind(this),
                cellRenderer: this.consentIdCellRenderer.bind(this) },
              { headerName: 'Customer Reference', field: 'customer_ref', filter: 'agTextColumnFilter', filterParams: this.filterParam ,cellRenderer: this.bindCustomerRef.bind(this),minWidth: 140},
              { headerName: 'AA ID', field: 'aggregator_id', filter: 'agTextColumnFilter', filterParams: this.filterParam },
              { headerName: 'Conset Handle', field: 'consent_handle', width: 110, filter: 'agTextColumnFilter'},
              {
                headerName: 'Status', field: 'session_status', cellRenderer: this.allConsentStatus.bind(this),
                cellClassRules: {
                  'pending text-center': params => params.value === 'PENDING',
                  'ActiveReady text-center': params => params.value === 'ACTIVE',
                  'readystatus text-center': params => params.value === 'READY',
                  'expired text-center': params => params.value === 'EXPIRED',
                  'paused text-center': params => params.value === 'PAUSED',
                  'failed text-center': params => params.value === 'FAILED',
                  'revoked text-center': params => params.value === 'REVOKED',
                  'timeout text-center': params => params.value === 'TIMEOUT',
                  'denied text-center':params => params.value === 'DENIED',
                  'delivered text-center': params => params.value === 'DELIVERED',
                  'completed text-center': params => params.value === 'COMPLETED'
                }, filter: 'agTextColumnFilter', filterParams: this.filterParam
              },
              { headerName: 'Session ID', field: 'session_id', filter: 'agTextColumnFilter', filterParams: this.filterParam },
              { headerName: 'FI Start Date', field: 'fi_data_range_from', valueFormatter: this.dateValueFormatter.bind(this), filter: 'agDateColumnFilter', filterParams: this.datefilter,minWidth: 150 },
              { headerName: 'FI End Date', field: 'fi_data_range_to', valueFormatter: this.dateValueFormatter.bind(this), filter: 'agDateColumnFilter', filterParams: this.datefilter,minWidth: 150 },
              { headerName: 'Actions', field: 'Actions', width: 110, cellRenderer: FiActionButtonComponent , sortable: false,
              cellRendererParams: {
                context: this.showloader.bind(this),
              },}
            ];
    }
    else {
      this.type = 'DataRequestFip';
      this.columnDefs = [
        { headerName: 'Customer ID', field: 'customerId', filter: 'agTextColumnFilter', filterParams: this.filterParam, cellRenderer: this.consentId.bind(this) },
        { headerName: 'Session ID', field: 'sessionId', filter: 'agTextColumnFilter', filterParams: this.filterParam, valueFormatter: params => this.formatField(params.value) },
        { headerName: 'FI Start Date', field: 'FIDataRange.from', valueFormatter: this.dateValueFormatter.bind(this), filter: 'agDateColumnFilter', filterParams: this.datefilter },
        { headerName: 'FI End Date', field: 'FIDataRange.to', valueFormatter: this.dateValueFormatter.bind(this), filter: 'agDateColumnFilter', filterParams: this.datefilter },
      ];
    }
  
    this.isLoggedin = true;
    // this.dataService.showHeader(true,localStorage.getItem('username')) //<---    
    this.dataService.showHeader(true,this.tokenData.username)

    this.consentService.branding.subscribe((res)=>{ 
      console.log("res---->",res)
      if(res === 'open') {
        this.isOpenNavbar = true;
      }else {
        this.isOpenNavbar = false;
      }
    })
  }


  selectfiStatus(status) {
    this.statusCount = 1;
    this.filterCount = this.statusCount;
    this.fiStatusFilterQuery = status;
    this.chipList.push(status)
  }

  applyFilter() {
    this.dialog.closeAll();
    
  }

  clearSelection() {
    this.fitype = '';
    this.status = '';
    this.fiStartDate = '';
    this.fiEndDate = '';
    this.fiExpiryStartDate = '';
    this.fiExpiryEndDate = '';
    this.fitypeFilterQuery = this.fitype.value;
    this.fiStatusFilterQuery = this.status.value;
    this.chipList = [];
  }


  getAllFIdata() {
    this.isLoadingResults = true;
    this.getAllFIdataSubscription = this.consentService.getAllFIdata().subscribe((consentRes) => {
      this.isLoadingResults = false;

      this.data = consentRes.result.data;
      this.resultsLength = consentRes.result.totalCount;

    }, (error) => {    
      this.isLoadingResults = false;
      this.snackbar.open(error.errorMessage.errorMessage, 'Dismiss', {
        duration: 5000
      });
    });
  }

  downloadCSV(csvString: string, fileName: string) {
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8' });
    saveAs(blob, fileName);
  }
  downloadPDF(pdfString: ArrayBuffer, fileName: string) {
    const uint8Array = new Uint8Array(pdfString);
    const blob = new Blob([uint8Array], { type: 'application/pdf' });
    saveAs(blob, fileName);
  }

  downloadFI(session_id) {
    this.downloadFIdataSubscription = this.consentService.downloadFI(session_id).subscribe((res) => {
      if (!res.error) {
        console.log("Download data:", res.result.data);
        this.downloadCSV(res.result.data, `${session_id}_fiData.csv`);
      } else {
        this.snackbar.open(res.errorMessage, 'Dismiss', {
          duration: 5000
        });
      }
      this.isLoadingResults = false;
    }, (error) => {
      this.snackbar.open(error.message, 'Dismiss', {
        duration: 5000
      });
    });
  }

  StartDate(start, end) {
    if (start.value && end.value) {
      const startDate = 'FI start Date'
      this.chipList.push(startDate)
    }
    this.data = this.data.filter((res) => {
      if (moment(new Date(res.FIDataRange.from)).format('DD/MM/YYYY') > start.value && moment(new Date(res.FIDataRange.from)).format('DD/MM/YYYY') < end.value) {
        return res
      }
    })
  }

  ExpiryDate(start, end) {
    if (start.value && end.value) {
      const startDate = 'FI End Date'
      this.chipList.push(startDate)
    }
    this.data = this.data.filter((res) => {
      if (moment(new Date(res.FIDataRange.to)).format('DD/MM/YYYY') > start.value && moment(new Date(res.FIDataRange.to)).format('DD/MM/YYYY') < end.value) {
        return res
      }
    })
  }

  selectFItype(fitype) {
    this.fitypeFilterQuery = fitype;
    this.chipList.push(fitype);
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
      return '-'
    }
  }

  consentId(param) {
    if (param.value === null) {
      return '-';
    } else {
      const username = param.value;
      const firstLetter = username.charAt(0).toUpperCase();
      return `<span class="displayCustomerId">${firstLetter}</span>${username}`;
    }
  }
  formatField(value) {
    return value === null ? '-' : value;
  }

  showloader(env) {
    this.isSpinner = env;
  }

    consentIdValueGetter(params) {
    console.log("consentIdValueGetter params--->", params);
    const consentId = params.data && params.data.customer_id ? params.data.customer_id : null; //Safely access value
    return consentId ? consentId : '-';
  }

  consentIdCellRenderer(params) {
    console.log("consentIdCellRenderer params--->", params);
    const username = params.value; // valueGetter ensures a value is present (or '-')
    const firstLetter = username.charAt(0).toUpperCase();

    return `
      <span class="displayCustomerId">
        ${firstLetter}
      </span>
      ${username}
    `;
  }
  bindCustomerRef(param) {
    if(param.value) {
     const type = param.value
     return `${type}`
   }else {
     return '-';
   }
 }
}
