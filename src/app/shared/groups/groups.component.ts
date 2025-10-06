import { Component, OnInit, ElementRef, Renderer2 } from '@angular/core';
import { Router } from '@angular/router';
import { ConsentService } from 'src/app/service/consent.service';
import { ColDef, IDatasource, IGetRowsParams } from 'ag-grid-community'
import { MatDialog } from '@angular/material/dialog';
import { DataSharingService } from 'src/app/service/data-sharing.service';
import { DeviceDetectorService } from 'ngx-device-detector';
import { AddGroupModalComponent } from 'src/app/models/add-group-modal/add-group-modal.component';
import { ConfirmModalComponent } from 'src/app/models/confirm-modal/confirm-modal.component';
import { UserService } from 'src/app/core/services/user.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { checkPermission } from "src/app/middleware/permission";
import { GetTokenDataService } from 'src/app/service/get-token-data.service';
import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';
import { group } from 'src/app/api-endpoints/api-endpoints';

@Component({
  selector: 'app-groups',
  templateUrl: './groups.component.html',
  styleUrls: ['./groups.component.scss']
})
export class GroupsComponent implements OnInit {
  public overlayNoRowsTemplate =
  '<span></span>';
  isLoggedin:boolean = false;
  isDesktopDevice: boolean = false;
  isMobile: boolean = false;
  isTablet: boolean = false; 
  constentStyleData;
  param;
  filterParam = {
    suppressAndOrCondition: true, // Hide 'and'/'or' dropdown
  }
  defaultColDef = {
    sortable: true,
    // filter: true,
    // enableRowGroup: true,
    flex: 1,
    minWidth: 170,
    resizable: true
  };
  rowData = [];
  rowHeight = 60;
  selectedRow = [];
  columnDefs: ColDef[] = [
    { headerName: 'Group', field: 'name', filter: 'agTextColumnFilter', filterParams: this.filterParam,checkboxSelection: true},
  ];
  gridOptions : object = {};
  isLoadingResults: boolean;
  data;
  resultsLength;
  isOpenNavbar:boolean = false;
  // role = localStorage.getItem('roles');
  role;
  currentPage = 1;
  pageSize = 10; // Change as needed
  totalPages = 1;
  enterpriseUser = environment.enterpriseUser
  gridApi;
  dataSource: IDatasource;
  default_page_size : number = environment.default_page_size;
  tokenData;
  apiSixUrl : string = environment.apiSixUrl;
  commonURL : string = environment.commonUrl;
  realm: string =  environment.realm;
  constructor(
    private router: Router,
    private consentService: ConsentService,
    private el: ElementRef,
    private renderer: Renderer2,
    private dataService : DataSharingService,
    private dialog: MatDialog,
    private deviceService: DeviceDetectorService,
    private userService : UserService,
    private snackbar: MatSnackBar,
    private tokenService : GetTokenDataService,
    private http: HttpClient
  ) { 
    this.gridOptions = {
      cacheBlockSize: environment.default_page_size,
      // rowModelType: 'serverSide',
      // suppressServerSideInfiniteScroll: "partial",
      suppressHorizontalScroll: true,
      enableRangeSelection: true,
      enableCharts: true,
      animateRows: true,
      // rowSelection: 'multiple'
      pagination: true,
      rowModelType: 'infinite',
      paginationPageSize: 20
    }
  }

  ngOnInit(): void {
    this.tokenData = this.tokenService.getTokenData();
    this.role = this.tokenService.getRole();
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    this.dataService.showHeader(true,this.tokenData?.username);
      this.isLoggedin = true;
     
    // to get updated list
    this.dataService.clickedToUpdateGroupList.subscribe(() => {
      console.log("subscribe works")
      this.onGridReady(this.param);
    })
    this.consentService.branding.subscribe((res)=>{ 
      console.log("res---->",res)
      if(res === 'open') {
        this.isOpenNavbar = true;
      }else {
        this.isOpenNavbar = false;
      }
    })
  }


  deleteGroup() {
    this.deleteRoles(this.selectedRow)
  }


  deleteRoles(user){
    const dialogRef = this.dialog.open(ConfirmModalComponent, {
      width: '700px',
      data: {
        userDetails: user,
        type:'group',
        message:"Are you sure you want to permanently delete the selected group?"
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

  openDialog() {
    const dialogRef = this.dialog.open(AddGroupModalComponent, {
      width: '700px',
      maxHeight : '500px',
    
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 'closed') {
        this.ngOnInit();
        this.onGridReady(this.param);
      }
    });
  }

  onSelectionChanged(event) {
    console.log("eventchange",event)
    this.selectedRow = []
    this.selectedRow = event.api.getSelectedRows();
    console.log("event",event.api.getSelectedRows())
  }


  onGridReady(params) {
    console.log("Grid ready:", params);
    this.param = params;
    this.param.api.showLoadingOverlay();
    if(this.role.includes('realm-admin')){
      console.log("inside include");
      
      // this.userService.getAllGroups().subscribe((res) => {
      //   if(res){
      //     this.isLoadingResults = false;
      //     this.data = res.result.data;
      //     this.resultsLength = res.length;
      //     console.log("this.data",this.data)
      //     // this.param.api.setRowData(this.data, this.resultsLength);
      //     this.rowData = this.data;
      //   }
      // }, (error) => {
      //   this.isLoadingResults = false;
      //   this.param.api.hideOverlay();
      //   console.error("Error occured while fetching all users",error);
      //   this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
      //     duration: 5000
      //   });
      // })
      params.api.sizeColumnsToFit();
      params.api.setDatasource(this.getGroups());
    }else{
      console.log("outside include");

      this.userService.getGroupData().subscribe((res) => {
        if(res){
          this.isLoadingResults = false;
          this.data = res.result.data;
          this.resultsLength = res.length;
          console.log("this.data",this.data)
          // this.param.api.setRowData(this.data, this.resultsLength);
          this.rowData = this.data
        }
      }, (error) => {
        this.isLoadingResults = false;
        this.param.api.hideOverlay();
        console.error("Error occured while fetching all users",error);
        this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
          duration: 5000
        });
      })
    }
    this.consentStyle();
  }

  getRowClass(params) {
    return params.node.hovered ? 'hovered-row' : '';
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
    this.router.navigateByUrl('fiu/groups/' + `${event.data.id}`);
  }

  checkPermission(permission: string): boolean {
    return checkPermission(permission);
  }

  getGroups() {
      const dataSource = {
        getRows: (params: IGetRowsParams) => {
   //     console.log('Fetching rows', params);
            console.log('params',params.filterModel)
            const filterParams = Object.entries(params.filterModel as { [key: string]: { filter: string , dateFrom: string} })
            .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value.filter ? value.filter : value.dateFrom)}`)
            .join('&');
  
            let url;
            if(!filterParams) {
              
              url = `${this.apiSixUrl}${this.commonURL}${group}?realm=${this.realm}&page=${params.endRow / this.default_page_size}`
            }else if(filterParams) {
              url = `${this.apiSixUrl}${this.commonURL}${group}?realm=${this.realm}&page=${params.endRow / this.default_page_size}&${filterParams}`
            }
            // const currentPage = params.startRow / pageSize;
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          this.http.get<any[]>(`${url}`)
            .subscribe(
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              (response: any) => {
                // params.successCallback(data.result.data.data, data.result.totalCount);
                const rowData = response?.result?.data || [];
  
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
