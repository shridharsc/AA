import { UserService } from 'src/app/core/services/user.service';
import { Component, ElementRef, OnInit, Renderer2, ViewChild } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSort } from '@angular/material/sort';
import { Subscription } from 'rxjs';

import { AddRoleModelComponent } from 'src/app/models/add-role-model/add-role-model.component';
import { ConsentService } from 'src/app/service/consent.service';
import { environment } from 'src/environments/environment';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef,IsRowSelectable, IRowNode, IGetRowsParams, IDatasource } from 'ag-grid-community'
import { RoleActionButtonComponent } from '../role-action-button/role-action-button.component';
import { ConfirmModalComponent } from 'src/app/models/confirm-modal/confirm-modal.component';
import { Router } from '@angular/router';
import { DataSharingService } from 'src/app/service/data-sharing.service';
import { DeviceDetectorService } from 'ngx-device-detector';
import { checkPermission } from "src/app/middleware/permission";
import { GetTokenDataService } from 'src/app/service/get-token-data.service';
import { HttpClient } from '@angular/common/http';
import { getRoles } from 'src/app/api-endpoints/api-endpoints';

// LicenseManager.setLicenseKey("[TRIAL]_this_AG_Grid_Enterprise_key_( AG-043903 )_is_granted_for_evaluation_only___Use_in_production_is_not_permitted___Please_report_misuse_to_( legal@ag-grid.com )___For_help_with_purchasing_a_production_key_please_contact_( info@ag-grid.com )___All_Front-End_JavaScript_developers_working_on_the_application_would_need_to_be_licensed___This_key_will_deactivate_on_( 30 September 2023 )____[v2]_MTY5NjAyODQwMDAwMA==4a43d539f6521489ef3e796e6a5d1d09")
@Component({
  selector: 'app-role-configaration',
  templateUrl: './role-configaration.component.html',
  styleUrls: ['./role-configaration.component.scss']
})
export class RoleConfigarationComponent implements OnInit {
  displayedColumns: string[] = ['name', 'description','action'];
  data;
  public overlayNoRowsTemplate =
  '<span></span>';
  resultsLength = 0;
  isLoadingResults = false;
  isRateLimitReached = false;
  pageSize = environment.default_page_size;
  searchQuery: string;
  searchBox = new FormControl;
  filteredData;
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
  userRealm;
  filterParam = {
    suppressAndOrCondition: true, // Hide 'and'/'or' dropdown
  }
  rowData = [];
  defaultColDef = {
    sortable: true,
    flex: 1,
    minWidth: 170,
    resizable: true
  };
  param;
  components: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    [p: string]: any;
  } = {
      medalRenderer: RoleActionButtonComponent,
    };
  gridOptions: object = {};
  selectedRow = [];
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
  apiSixUrl : string = environment.apiSixUrl;
  commonURL : string = environment.commonUrl;
  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;
  @ViewChild('agGrid') agGrid: AgGridAngular; // Add this line to get a reference to the Ag-Grid
  columnDefs: ColDef[] = [
    { headerName: 'Role', field: 'role_name', filter: 'agTextColumnFilter', filterParams: this.filterParam,checkboxSelection: true,headerCheckboxSelection: true,showDisabledCheckboxes: true,cellRenderer: this.rolename.bind(this),minWidth: 340},

    {
      headerName: 'Description', field: 'role_description'
    },
 
  ];
  tokenData;
  constructor(
    private snackbar: MatSnackBar,
    private consentService: ConsentService,
    private userService: UserService,
    private dialog: MatDialog,
    private el: ElementRef,
    private renderer: Renderer2,
    private router: Router,
    private dataService : DataSharingService,
    private deviceService: DeviceDetectorService,
    private tokenService : GetTokenDataService,
    private http : HttpClient
  ) {
    this.gridOptions = {
      cacheBlockSize: environment.default_page_size,
      suppressHorizontalScroll: true,
      enableRangeSelection: true,
      enableCharts: true,
      animateRows: true,
      rowSelection: 'multiple',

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
    this.consentService.isModalclose.subscribe((value: boolean) => {
      console.log('in configuration:', value);
      if(value){
        this.param.api.deselectAll();
          this.onGridReady(this.param);
          this.consentService.isModalclose.next(false);
            }
    });
    this.dataService.showHeader(true,this.tokenData?.username)

    this.consentService.branding.subscribe((res)=>{ 
      console.log("res---->",res)
      if(res === 'open') {
        this.isOpenNavbar = true;
      }else {
        this.isOpenNavbar = false;
      }
    })    
  }

  openDialog() {
    const dialogRef = this.dialog.open(AddRoleModelComponent, {
      width: '700px',
      maxHeight : '700px',
      data: {
        userRealm:this.userRealm
      }
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 'closed') {
        this.ngOnInit();
        this.onGridReady(this.param);
      }
    });
  }

  removeChip(event) {
    this.chipList.map((res,index)=>{
      if(res === event) {
        this.chipList.splice(index,1);
      }
    })
  }


  rolename(param) {
    const role = param.value;
    if(role) {
      return `<span style="padding: 5px 21px;
      font-size: 13px;
      border-radius: 20px;
      background: #D5DCFF;
      color:#314BD0;
      position: relative;">${role}</span>`
    }else {
      return ''
    }
  }


  getRowClass(params) {
    return params.node.hovered ? 'hovered-row' : '';
  }

  onGridReady(params) {
    console.log("Grid ready:", params);
    this.param = params;
    this.param.api.showLoadingOverlay();
    // this.userService.getRealmRoles().subscribe((res) => {
    //   if (res) {
    //     this.isLoadingResults = false;
    //     this.data = res.result.data;
    //     this.resultsLength = res.result.data.length;
    //     console.log("realm data:",this.data)
    //     this.param.api.hideOverlay();
    //     // this.param.api.setRowData(this.data, this.resultsLength);
    //     this.rowData = this.data;
    //   }
    // }, (error) => {
    //   this.isLoadingResults = false;
    //   this.param.api.hideOverlay();
    //   console.error("Error occured while fetching all users",error?.errorMessage?.errorMessage);
    //   this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
    //     duration: 5000
    //   });
    // })
    // this.consentStyle()
    params.api.sizeColumnsToFit();
    params.api.setDatasource(this.getRole());
  }
  public isRowSelectable: IsRowSelectable = (
    params: IRowNode
  ) => {
    return !!params.data && params.data.name !== 'admin' && params.data.name !== 'users';
  };
 

  onSelectionChanged(event) {
    console.log("eventchange",event)
    this.selectedRow = []
    this.selectedRow = event.api.getSelectedRows();
    console.log("event",event.api.getSelectedRows())
  }


  deleteRole() {
    this.deleteRoles(this.selectedRow)
  }

  deleteRoles(user){
    const dialogRef = this.dialog.open(ConfirmModalComponent, {
      width: '700px',
      data: {
        userDetails: user,
        type:'role',
        message:"Are you sure you want to permanently delete the selected role?"
      }
    });

    dialogRef.afterClosed().subscribe((result) => {
      console.log("modal closed:",result);
      if (result === 'closed') {
        this.ngOnInit();
      }
      this.param.api.deselectAll();
      this.onGridReady(this.param);
    });
  }

  consentStyle() {
 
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

  
  onRowClicked(event) {
    console.log("event--->",event)
    this.router.navigateByUrl('fiu/roles/' + `${event.data.role_id}`);
  }

  checkPermission(permission: string): boolean {
    return checkPermission(permission);
  }


  getRole() {
    const dataSource = {
      getRows: (params: IGetRowsParams) => {
      
          console.log('Getting datasource rows, start: ' + params.startRow + ', end: ' + params.endRow);
          console.log('params',params.filterModel)
          const filterParams = Object.entries(params.filterModel as { [key: string]: { filter: string , dateFrom: string} })
          .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value.filter ? value.filter : value.dateFrom)}`)
          .join('&');

          let url;
          if(!filterParams) {
            http://localhost:3003/api/fiu/v1/vdcap-uat-fiu/roles
            url = `${this.apiSixUrl}${this.commonURL}${getRoles}?page=${params.endRow / this.default_page_size}`
          }else if(filterParams) {
            url = `${this.apiSixUrl}${this.commonURL}${getRoles}?page=${params.endRow / this.default_page_size}&${filterParams}`
          }
          // const currentPage = params.startRow / pageSize;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        this.http.get<any[]>(`${url}`)
          .subscribe(
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (response: any) => {
              // params.successCallback(data.result.data.data, data.result.totalCount);
              const rowData = response?.result?.data?.data || [];

              params.successCallback(rowData, response?.result?.totalCount || rowData.length);
              
               this.param.api.hideOverlay();
            },
            () => {
              params.failCallback();
            }
          );
      },
    };
    return dataSource;
      }
}
