import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, OnInit, Renderer2, ViewChild } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSort } from '@angular/material/sort';
import { Router } from '@angular/router';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef } from 'ag-grid-community';
import { Subscription } from 'rxjs';
import { CustomKeycloakService } from 'src/app/core/services/custom-keycloak.service';
import { UserService } from 'src/app/core/services/user.service';
import { SearchPipe } from 'src/app/core/shared/search.pipe';
import { ConfirmModalComponent } from 'src/app/models/confirm-modal/confirm-modal.component';
import { ConsentService } from 'src/app/service/consent.service';
import { DataSharingService } from 'src/app/service/data-sharing.service';
import { environment } from 'src/environments/environment';
import { DeviceDetectorService } from 'ngx-device-detector';
import { RaiseTicketComponent } from 'src/app/models/raise-ticket/raise-ticket.component';
import moment from 'moment';
import { GetTokenDataService } from 'src/app/service/get-token-data.service';


@Component({
  selector: 'app-support',
  templateUrl: './support.component.html',
  styleUrls: ['./support.component.scss']
})
export class SupportComponent  implements OnInit{
  displayedColumns: string[] = ['email', 'status', 'action'];
  data = [];

  resultsLength = 0;
  isLoadingResults = false;
  isRateLimitReached = false;
  pageSize = environment.default_page_size;
  searchQuery: string;
  searchBox = new FormControl;
  filteredData = [];
  fitypeFilterQuery: string;
  consentStatusFilterQuery: string;
  fitype = new FormControl;
  status = new FormControl;
  fitypes = ['DEPOSIT', 'SIP', 'RECURRING DEPOSIT'];
  consentStatus = ['Pending', 'Ready', 'Failed'];
  filterCount = 0;
  fiTypeCount = 0;
  statusCount = 0;
  showFilter: boolean = false;
  getAllConsentsSubscription: Subscription;
  getConsentByIdSubscription: Subscription;
  raiseFIrequestSubscription: Subscription;
  chipList = [];
  constentStyleData;
  userData;
  userRealm;
  filterParam = {
    suppressAndOrCondition: true, // Hide 'and'/'or' dropdown
  }
  rowData = [];
  param;
  selectedRow=[];
  defaultColDef = {
    sortable: true,
    // filter: true,
    // enableRowGroup: true,
    flex: 1,
    minWidth: 170,
    resizable: true
  };
  gridOptions: object = {};
  isActive = false;
  isDeaftive = false;
  rowHeight = 50;
  isLoggedin:boolean = false;
  isDesktopDevice: boolean = false;
  isMobile: boolean = false;
  isTablet: boolean = false; 
  isOpenNavbar:boolean = false;
  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;
  @ViewChild('agGrid') agGrid: AgGridAngular; // Add this line to get a reference to the Ag-Grid
  params;
  datefilter =  {
    suppressAndOrCondition:true,
    comparator: (filterLocalDateAtMidnight, cellValue: string) => {
      const filterDate = filterLocalDateAtMidnight.toLocaleDateString();
      const cellDate = new Date(cellValue).toLocaleDateString();

      console.log("Filtered Date: ", filterDate, " cellValue: ", cellDate);
      console.log("filterDate === cellDate : ",filterDate === cellDate);
      
      if(filterDate === cellDate){
        return 0;
      }
      else{
        return 1;
      }
      
    }
  }
  columnDefs: ColDef[] = [
    { headerName: 'Ticket id', field: 'key', filter: 'agTextColumnFilter', filterParams: this.filterParam,cellRendererParams: {
      context: this.handleActionButtonClick.bind(this),
    },checkboxSelection: true,headerCheckboxSelection: true
    },
    // {
    //   headerName: 'Category', field: 'enabled'
    // },
    {
      headerName: 'Subject', field: 'fields.summary'
    },
    {
      headerName: 'Created date', 
      field: 'fields.created',
      valueFormatter: this.dateValueFormatter.bind(this),
      filter: 'agDateColumnFilter',
      filterParams:this.datefilter,

    },
    {
      headerName: 'Due date', 
      field: 'fields.duedate',
      valueFormatter: this.dateValueFormatter.bind(this),
      filter: 'agDateColumnFilter',
      filterParams:this.datefilter,

    },
    {
      headerName: 'Status', field: 'fields.status.name', cellRenderer: this.allConsentStatus.bind(this),
      cellClassRules: {
        'ticket-block': params => { return params.value === 'Cancelled' || params.value === 'Resolved' },
        'ticket-activestate': params => { return params.value === 'Waiting for support' || params.value === 'In progress' || params.value === 'Escalated' || params.value === 'Pending'},
      }, filter: 'agTextColumnFilter', filterParams: this.filterParam
    }
  ];
  tokenData;
  public overlayNoRowsTemplate =
  '<span></span>';
  constructor(
    private searchPipe: SearchPipe,
    private snackbar: MatSnackBar,
    private consentService: ConsentService,
    private dialog: MatDialog,
    private userService: UserService,
    private http: HttpClient,
    private el: ElementRef,
    private renderer: Renderer2,
    private customKeycloakService: CustomKeycloakService,
    private router: Router,
    private dataService : DataSharingService,
    private deviceService: DeviceDetectorService,
    private tokenService : GetTokenDataService,

  ) { 
    this.gridOptions = {
      cacheBlockSize: 100,
      // rowModelType: 'serverSide',
      // suppressServerSideInfiniteScroll: "partial",
      suppressHorizontalScroll: true,
      enableRangeSelection: true,
      enableCharts: true,
      animateRows: true,
      rowSelection: 'multiple'
    }
  }

  ngOnInit(): void {
    this.tokenData = this.tokenService.getTokenData();
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    console.log("this.isTablet ",this.isTablet )
    this.userRealm = localStorage.getItem('userRealm') ? JSON.parse(localStorage.getItem('userRealm')).name : ''
    // this.getAllUsers(this.userRealm)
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

  deleteUser(user){
    const dialogRef = this.dialog.open(ConfirmModalComponent, {
      width: '700px',
      data: {
        userDetails: user,
        type:'ticket',
        message:"Are you sure you want to permanently delete the selected ticket?"
      }
    });

    dialogRef.afterClosed().subscribe((result) => {
      console.log("modal closed:",result);
      if (result === 'closed') {
        this.param.api.deselectAll();
        this.onGridReady(this.param);
      }
    });
  }

  handlePageEvent(event) {
    // console.log("Event:", event);
    const pageNo = event.pageIndex + 1;
    console.log(pageNo)
  }

  onEnter(): void {
    // Do something with the searchQuery

    this.searchQuery = this.searchBox.value
    this.filteredData = this.searchPipe.transform(this.data, this.searchQuery);
    // console.log("FilteredData:",this.filteredData);
    this.resultsLength = this.filteredData.length;
  }

  openDialog() {
    const dialogRef = this.dialog.open(RaiseTicketComponent, {
      width: '700px',
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 'closed') {
        // this.ngOnInit();
        this.onGridReady(this.param);
        // Perform actions or update data in the parent component as needed
      }
    });
  }

  removeChip(event) {
    this.chipList.map((res, index) => {
      if (res === event) {
        this.chipList.splice(index, 1);
      }
    })
  }
  toggleDisplayFilter() {
    this.showFilter = !this.showFilter;
  }

  getAllUsers() {
    this.isLoadingResults = true;
    this.consentService.getAllUser().subscribe((res) => {
      if (res) {
        this.isLoadingResults = false;
        this.data = res;
        this.resultsLength = res.length;
      }
    }, (error) => {
      this.isLoadingResults = false;
      console.error("Error occured while fetching all users",error?.errorMessage?.errorMessage);
      this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
        duration: 5000
      });
    })
  }

  applyFilter() {

  }

  getRowClass(params) {
    return params.node.hovered ? 'hovered-row' : '';
  }

  allConsentStatus(param) {
    console.log("params--->",param.value)
    if(param){
      
      console.log("type",param.value)
      return `<span>${param.value}</span>`
    }else {
      return `<span></span>`
    }
   
  }

  onGridReady(params) {
    console.log("Grid ready:", params);
    if(this.params === undefined || this.params === null) {
      this.params = params;
    }
    // params.api.setDatasource(this.getDataSource());
    const param = {
      projectKey : 'AASM'
    }
    this.params.api.showLoadingOverlay();
    this.consentService.getAllIssues(param).subscribe((res) => {
        if (res) {
                this.isLoadingResults = false;
                this.data = res?.issues;
                this.resultsLength = res?.total;
                console.log("this.data",this.data)
                // this.params.api!.setRowData(this.data, this.resultsLength);
                this.rowData = this.data;
        }
      }, (error) => {
              this.isLoadingResults = false;
              this.params.api.hideOverlay();
              console.error("Error occured while fetching all users",error?.errorMessage?.errorMessage);
              // params.failCallback();
              this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
                duration: 5000
              });
      })
      this.consentStyle()
  }

  private getDataSource() {
    const dataSource = {
      getRows: (params) => {
          console.log("params", params)
          // this.http.get<any[]>(`${environment.apiUrl}/api/fiu/v1/aggregators`)
          //   .subscribe(
          //     async (data: any) => {
          //       console.log("data", data)
          //       params.successCallback(data.result.data, data.result.totalCount);
          //     },
          //     (error: any) => {
          //       params.failCallback();
          //     }
          //   );
            this.consentService.getAllUser().subscribe((res) => {
              if (res) {
                this.isLoadingResults = false;
                this.data = res;
                this.resultsLength = res.length;
                console.log("this.data",this.data)
                params.successCallback(this.data, this.resultsLength);
              }
            }, (error) => {
              this.isLoadingResults = false;
              console.error("Error occured while fetching all users",error?.errorMessage?.errorMessage);
              params.failCallback();
            })
      },
    };
    return dataSource;
  }

  handleActionButtonClick(env) {
    console.log("handleCellRendererData",env)
    this.onGridReady(env);
  }

  consentId(param) {
    const username = param.value ? param.value : '-';
    const firstletter = username.charAt(0).toUpperCase();
    return `<span class="displayCustomerId">${firstletter}</span>${param.value}`
  }

  onSelectionChanged(event) {
    console.log("eventchange",event)
    this.selectedRow = []
    this.selectedRow = event.api.getSelectedRows();
    console.log("event",event.api.getSelectedRows())
    this.param = event;
    let count = 0
    let countDeactive = 0;
    this.selectedRow.forEach((res=>{
      if(res.enabled === true) {
        count ++
      }
      if(res.enabled === false) {
        countDeactive ++
      }
    }))
    if(count > 0) {
      this.isActive = true
      this.isDeaftive = false
    }
    if(countDeactive > 0) {
      this.isDeaftive = true
      this.isActive = false
    }
    if(count > 0 && countDeactive > 0) {
      this.isActive = false;
      this.isDeaftive = false;
    }
  }

  headerDeleteOption(env) {
    console.log("env---->",env.api.getSelectedRows())
    const selectRow = env.api.getSelectedRows();
    if(selectRow.length > 0) {
      this.deleteUser(selectRow)
      this.param = env;
    }
  }

  deleteOption() {
    // const selectRow = this.param.api.getSelectedRows();
    console.log("this.selectedRow",this.selectedRow)
    if(this.selectedRow.length > 0) {
      this.deleteUser(this.selectedRow)
    }
  }

  // deactivate() {
  //   if(this.selectedRow.length > 0) {
  //     this.deactivateUser(this.selectedRow)
  //   }
  // }

  // activate() {
  //   if(this.selectedRow.length > 0) {
  //     this.activateUser(this.selectedRow)
  //   }
  // }

  // addRoles() {
  //   if(this.selectedRow.length > 0) {
  //     this.addRole(this.selectedRow)
  //   }
  // }

  consentStyle() {
    // this.constentStyleData = window.localStorage.getItem('theme') ? JSON.parse(window.localStorage.getItem('theme')) : '';
    // this.appTheme();
    console.log("set",this.constentStyleData)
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

  appTheme() {
    this.consentService.appTheme.subscribe((res)=>{
      this.constentStyleData = res
    })
  }

  onRowClicked(event) {
    console.log("event--->",event)
    this.router.navigateByUrl('fiu/supports/' + `${event.data.key}`);
  }

  dateValueFormatter(params) {
    // Apply the DatePipe for date formatting  
    if(params.value) {  
    const date = params?.value?.split('T')[0];
    return moment(date).format('MMM DD, yyyy');
    }else {
      return '-'
    }
  }
}
