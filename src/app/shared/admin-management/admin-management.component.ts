import { ConfirmModalComponent } from './../../models/confirm-modal/confirm-modal.component';
import { UserService } from './../../core/services/user.service';
import { Component, ElementRef, OnInit, Renderer2, ViewChild } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSort } from '@angular/material/sort';
import { Subscription } from 'rxjs';
import { AddUserModelComponent } from 'src/app/models/add-user-model/add-user-model.component';
import { SelectRoleModalComponent } from 'src/app/models/select-role-modal/select-role-modal.component';
import { ConsentService } from 'src/app/service/consent.service';
import { environment } from 'src/environments/environment';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef, IDatasource, IGetRowsParams } from 'ag-grid-community';
// import { LicenseManager } from 'ag-grid-enterprise'
import { UserActionButtonComponent } from '../user-action-button/user-action-button.component';
import { CustomerIdComponent } from '../customer-id/customer-id.component';
import { Router } from '@angular/router';
import { DataSharingService } from 'src/app/service/data-sharing.service';
import { DeviceDetectorService } from 'ngx-device-detector';
import { checkPermission } from "src/app/middleware/permission";
import { GetTokenDataService } from 'src/app/service/get-token-data.service';
import { HttpClient } from '@angular/common/http';
import { users } from 'src/app/api-endpoints/api-endpoints';
// LicenseManager.setLicenseKey("[TRIAL]_this_AG_Grid_Enterprise_key_( AG-043903 )_is_granted_for_evaluation_only___Use_in_production_is_not_permitted___Please_report_misuse_to_( legal@ag-grid.com )___For_help_with_purchasing_a_production_key_please_contact_( info@ag-grid.com )___All_Front-End_JavaScript_developers_working_on_the_application_would_need_to_be_licensed___This_key_will_deactivate_on_( 30 September 2023 )____[v2]_MTY5NjAyODQwMDAwMA==4a43d539f6521489ef3e796e6a5d1d09")

@Component({
  selector: 'app-admin-management',
  templateUrl: './admin-management.component.html',
  styleUrls: ['./admin-management.component.scss']
})
export class AdminManagementComponent implements OnInit {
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
  chipList= [];
  constentStyleData;
  userData;
  userRealm;
  keycloakUrl : string = environment.keycloakUrl;
  commonURL : string = environment.commonUrl;
  realm: string = environment.realm;
  filterParam = {
    suppressAndOrCondition: true, // Hide 'and'/'or' dropdown
  }
  rowData = [];
  param;
  selectedRow =[];
  defaultColDef = {
    sortable: true,
    // filter: true,
    // enableRowGroup: true,
    flex: 1,
    minWidth: 170,
    resizable: true
  };
  components: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    [p: string]: any;
  } = {
      medalRenderer: UserActionButtonComponent,
    };
  gridOptions: object = [];
  isActive = false;
  isDeaftive = false;
  rowHeight = 60;
  isLoggedin:boolean = false;
  isDesktopDevice: boolean = false;
  isMobile: boolean = false;
  isTablet: boolean = false; 
  isOpenNavbar:boolean = false;
  currentPage = 1;
  totalPages = 1;
    enterpriseUser = environment.enterpriseUser
    gridApi;
    dataSource: IDatasource;
    default_page_size : number = environment.default_page_size;
    info: string;
  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;
  @ViewChild('agGrid') agGrid: AgGridAngular; // Add this line to get a reference to the Ag-Grid
  params;
  frameworkComponents = {
    CustomerIdComponent: CustomerIdComponent
  };
  columnDefs: ColDef[];
  adminCol = [
    { headerName: 'User', field: 'email', filter: 'agTextColumnFilter', filterParams: this.filterParam, 
       // @ts-ignore here to suppress TypeScript error
      //  cellRendererFramework: CustomerIdComponent,cellRendererParams: {
      //   context: this.handleActionButtonClick.bind(this),
      // },
      checkboxSelection: true,
    // cellRenderer: this.callUserName,
    cellRenderer: this.callUserName,
    minWidth: 500
  },
    {
      headerName: 'Status', field: 'enabled', cellRenderer: this.allConsentStatus.bind(this),
      cellClassRules: {
        'pending': params => params.value === false,
        'activeStatus': params => params.value === true,
      }, filter: 'agTextColumnFilter', filterParams: this.filterParam
    },
 
  ];
  tokenData;
  constructor(
    private snackbar: MatSnackBar,
    private consentService: ConsentService,
    private dialog: MatDialog,
    private userService: UserService,
    private el: ElementRef,
    private renderer: Renderer2,
    private router: Router,
    private dataService : DataSharingService,
    private deviceService: DeviceDetectorService,
    private tokenService : GetTokenDataService,
    private http: HttpClient
  ) { 
    this.gridOptions = {
      cacheBlockSize: environment.default_page_size,
      suppressHorizontalScroll: true,
      // enableRangeSelection: true,
      // enableCharts: true,
      animateRows: true,
      // rowSelection: 'multiple',
      pagination: true,
      rowModelType: 'infinite',
      paginationPageSize: 20
    }
  }

  ngOnInit(): void {
    this.tokenData = this.tokenService.getTokenData();
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    this.userRealm = localStorage.getItem('userRealm') ? JSON.parse(localStorage.getItem('userRealm')).name : ''
      this.isLoggedin = true;

    // this.dataService.showHeader(true,localStorage.getItem('username')) //<---
    this.dataService.showHeader(true,this.tokenData?.username);

    this.consentService.branding.subscribe((res)=>{ 
      if(res === 'open') {
        this.isOpenNavbar = true;
      }else {
        this.isOpenNavbar = false;
      }
    })
  }

  addRole(user) {

    const dialogRef = this.dialog.open(SelectRoleModalComponent, {
      width: '700px',
      data: {
        userDetails: user
      }
    });

    dialogRef.afterClosed().subscribe((result) => {
      this.param.api.deselectAll();
      if (result === 'closed') {
        this.ngOnInit();
      }
    });
  } 

  deactivateUser(user) {
    for(let i=0;i<user.length;i++) {  
      const selectedUser = user[i];
        selectedUser['enabled'] = false;
        this.userService.activate_deactivateUser(user[i].id, selectedUser).subscribe(() => {
          this.snackbar.open(`Deactivated ${selectedUser.email}`, 'Dismiss', {
            duration: 5000
          });
          this.param.api.deselectAll();
          this.onGridReady(this.param);
        }, (error) => {
          console.log("Error:", error);
     
          this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
            duration: 5000
          });
        })
    }
  }

  activateUser(user) {
    for(let i=0;i<user.length;i++) { 
      const selectedUser = user[i];
      selectedUser['enabled'] = true;
      this.userService.activate_deactivateUser(user[i].id, selectedUser).subscribe(() => {
        this.snackbar.open(`Activated ${selectedUser.email}`, 'Dismiss', {
          duration: 5000
        });
        this.param.api.deselectAll();
        this.onGridReady(this.param);
      }, (error) => {
        console.log("Error:", error);
    
        this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
          duration: 5000
        });
      })
    }
  }

  deleteUser(user){
    const dialogRef = this.dialog.open(ConfirmModalComponent, {
      width: '700px',
      data: {
        userDetails: user,
        type:'user',
        message:"Are you sure you want to permanently delete the selected user?"
      }
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 'closed') {
        this.param.api.deselectAll();
        this.onGridReady(this.param);
      }
    });
  }


  openDialog() {
    const dialogRef = this.dialog.open(AddUserModelComponent, {
      width: '700px',
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 'closed') {
        this.onGridReady(this.param);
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
  

  getRowClass(params) {
    return params.node.hovered ? 'hovered-row' : '';
  }

  allConsentStatus(param) {
    console.log("param",param)
    if(param){
      let type = ''
      if(param?.value === false) {
        type = 'Deactive'
      }
      if(param?.value === true) {
        type = 'Active'
      }
      return `${type}`
    }else {
      return `<span></span>`
    }
   
  }

  onGridReady(params) {
    if(this.params === undefined || this.params === null) {
      this.params = params;
    } 
    // this.consentService.getAllUser().subscribe((res) => {
    //     if (res) {
    //             this.isLoadingResults = false;
    //             this.data = res;
    //             this.resultsLength = res.length;
    //             // this.params.api!.setRowData(this.data, this.resultsLength);
    //             this.rowData = this.data;
    //     }
    //   }, (error) => {
    //           this.isLoadingResults = false;
    //           this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
    //             duration: 5000
    //           });
    //   })
    //   this.consentStyle()
    params.api.sizeColumnsToFit();
    params.api.setDatasource(this.getUsers());
  }

  handleActionButtonClick(env) {
    this.onGridReady(env);
  }

  onSelectionChanged(event) {
    console.log("eventchange",event)
    this.selectedRow = []
    this.selectedRow = event.api.getSelectedRows();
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

  deleteOption() {
    if(this.selectedRow.length > 0) {
      this.deleteUser(this.selectedRow)
    }
  }

  deactivate() {
    if(this.selectedRow.length > 0) {
      this.deactivateUser(this.selectedRow)
    }
  }

  activate() {
    if(this.selectedRow.length > 0) {
      this.activateUser(this.selectedRow)
    }
  }

  addRoles() {
    if(this.selectedRow.length > 0) {
      this.addRole(this.selectedRow)
    }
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

  onRowClicked(event) {
    this.router.navigateByUrl('fiu/users/' + `${event.data.id}`);
  }

  checkPermission(permission: string): boolean {
    return checkPermission(permission);
  }

  getUsers() {
      const dataSource = {
        getRows: (params: IGetRowsParams) => {
          this.info = 'Getting datasource rows, start: ' + params.startRow + ', end: ' + params.endRow;
   //     console.log('Fetching rows', params);
            console.log('params',params.filterModel)
            // const filterParams = Object.entries(params.filterModel as { [key: string]: { filter: string , dateFrom: string} })
            // .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value.filter ? value.filter : value.dateFrom)}`)
            // .join('&');
            const page = params.endRow / this.default_page_size
            let pageSize = 20;
        
              let offset = (page - 1) * pageSize;
            // let url;
            // if(!filterParams) {
             const url = `${this.keycloakUrl}/admin/realms/${this.realm}${users}?first=${offset}&max=${pageSize}`
            // }
            // const currentPage = params.startRow / pageSize;
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          this.http.get<any[]>(`${url}`)
            .subscribe(
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              (response: any) => {
                // params.successCallback(data.result.data.data, data.result.totalCount);
                const rowData = response
                console.log("rowData--->",rowData)
                
                params.successCallback(rowData, rowData.length);
                console.log("this.params--->",this.params)
                this.params.api.setColumnDefs(this.adminCol);
                 this.params.api.hideOverlay();
                
              },
              () => {
                params.failCallback();
              }
            );
        },
      };
      return dataSource;
      
    }

    callUserName(param) {
        console.log("param callUserName",param)
        const firstletter = param?.data?.email ? param?.data?.email.charAt(0).toUpperCase() : param?.data?.firstName.charAt(0).toUpperCase() ;
        return `<span class="cursor-pointer"> <button mat-fab color="primary" class="admin-example-icon">
            <span class="firstletter">${firstletter}</span>
            </button> &nbsp;<span style="vertical-align: sub;"><span class="admin-userName mobile-userName" >${param?.data?.firstName ? (param.data?.firstName) : '-'} ${param.data?.lastName ? (param.data?.lastName) : ''}</span><span class="email mobile-email">${param?.data?.email} </span></span>
            </span>`
    }
}
