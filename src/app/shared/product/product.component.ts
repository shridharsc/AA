import { Component, ElementRef, OnInit, Renderer2, ViewChild } from '@angular/core';
import { ConsentService } from 'src/app/service/consent.service';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';
import { ConfirmModalComponent } from 'src/app/models/confirm-modal/confirm-modal.component';
import { DataSharingService } from 'src/app/service/data-sharing.service';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef, IDatasource, IGetRowsParams } from 'ag-grid-community';
import * as moment from 'moment';
// import { ProductActionButtonComponent } from '../product-action-button/product-action-button.component';
import { ProductFytypeComponent } from '../product-fytype/product-fytype.component';
import { TitleCasePipe } from '@angular/common';
import { DeviceDetectorService } from 'ngx-device-detector';
import { MatSnackBar } from '@angular/material/snack-bar';
import { checkPermission } from "src/app/middleware/permission";
import { GetTokenDataService } from 'src/app/service/get-token-data.service';
import { HttpClient } from '@angular/common/http';
import { getAllProductDetails } from 'src/app/api-endpoints/api-endpoints';

// LicenseManager.setLicenseKey("[TRIAL]_this_AG_Grid_Enterprise_key_( AG-043903 )_is_granted_for_evaluation_only___Use_in_production_is_not_permitted___Please_report_misuse_to_( legal@ag-grid.com )___For_help_with_purchasing_a_production_key_please_contact_( info@ag-grid.com )___All_Front-End_JavaScript_developers_working_on_the_application_would_need_to_be_licensed___This_key_will_deactivate_on_( 30 September 2023 )____[v2]_MTY5NjAyODQwMDAwMA==4a43d539f6521489ef3e796e6a5d1d09")
@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss']
})
export class ProductComponent implements OnInit {
  data;

  resultsLength = 0;
  isLoadingResults = false;
 
  constentStyleData;
  getfiTypes = [];
  chipList;
 
  filterParam = {
    suppressAndOrCondition: true, // Hide 'and'/'or' dropdown
  }
  rowData = [];
  param;
  defaultColDef = {
    sortable: true,
   
    flex: 1,
    minWidth: 170,
    resizable: true
  };
 
  gridOptions: object = {};
  type = 'product';
  apiUrl = environment.cubeUrl;
  currentPage = 1;
  pageSize = 10; // Change as needed
  totalPages = 1;
  enterpriseUser = environment.enterpriseUser
  gridApi;
  dataSource: IDatasource;
  default_page_size : number = environment.default_page_size;
  info: string;
  apiSixUrl : string = environment.apiSixUrl;
  commonURL : string = environment.commonUrl;
  @ViewChild('agGrid') agGrid: AgGridAngular; // Add this line to get a reference to the Ag-Grid
  components: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    [p: string]: any;
  } = {
      medalRenderer: ProductFytypeComponent,
    };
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
  };
  columnDefs: ColDef[] = [
    { headerName : 'Group' , field: 'group' ,filter: 'agTextColumnFilter',filterParams: this.filterParam,checkboxSelection: true },
    { headerName: 'Product Name', field: 'productName', filter: 'agTextColumnFilter', filterParams: this.filterParam},
    { headerName: 'FI type', field: 'productDetail', filter: 'agTextColumnFilter', filterParams: this.filterParam,cellRenderer: ProductFytypeComponent},
    { headerName: 'Status', field: 'status', filter: 'agTextColumnFilter', filterParams: this.filterParam , cellRenderer: this.statusConvert.bind(this)},
    { 
      headerName: 'Date Created', 
      field: 'created_at', 
      valueFormatter: this.dateValueFormatter.bind(this),
      filter: 'agDateColumnFilter', 
      filterParams: this.datefilter
    },
    { 
      headerName: 'Last Updated', 
      field: 'updated_at', 
      valueFormatter: this.dateValueFormatter.bind(this),
      filter: 'agDateColumnFilter', 
      filterParams: this.datefilter, 
    },
    { headerName: 'Total consent', field: 'productDetail', filter: 'agNumberColumnFilter', filterParams: this.filterParam,valueFormatter: this.totalConsent.bind(this)},
  ];
  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;
  isLoggedin: boolean = false;
  tableHeight = 45 //40;
  rowHeight = 50;
  isMobile: boolean = false;
  isTablet: boolean = false;
  isDesktopDevice: boolean = false;
  isOpenNavbar:boolean = false;
  params;
  selectedRow = [];
  tokenData;
  public overlayNoRowsTemplate =
  '<span></span>';
  constructor(
    private dialog: MatDialog,
    private router: Router,
    private service: ConsentService,
    private dataService : DataSharingService,
    private el: ElementRef,
    private renderer: Renderer2,
    private titlecasePipe: TitleCasePipe,
    private deviceService: DeviceDetectorService,
    private snackbar : MatSnackBar,
    private tokenService : GetTokenDataService,
    private http: HttpClient,

  ) {
    this.gridOptions = {
      cacheBlockSize: environment.default_page_size,
      suppressHorizontalScroll: true,
      enableRangeSelection: true,
      enableCharts: true,
      animateRows: true,
  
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
   
    this.isLoggedin = true;
    this.getfiTypes = localStorage.getItem('fiTypes') ? JSON.parse(localStorage.getItem('fiTypes')) : '';
    this.dataService.setData(this.getfiTypes);
    // this.dataService.showHeader(true,localStorage.getItem('username')); //<---
    this.dataService.showHeader(true,this.tokenData?.username);

    this.service.branding.subscribe((res)=>{ 
      console.log("res---->",res)
      if(res === 'open') {
        this.isOpenNavbar = true;
      }else {
        this.isOpenNavbar = false;
      }
    })
  }

  openDialog() {
    this.router.navigateByUrl("/fiu/product/addProduct");
  }

  removeChip(event) {
    this.chipList.map((res, index) => {
      if (res === event) {
        this.chipList.splice(index, 1);
      }
    })
  } 

  editProduct() {
    if(this.selectedRow.length) {
      const rowData = this.selectedRow[0]
      this.router.navigate(["/fiu/product/addProduct"], { queryParams: { product_id: rowData.product_id } });
    }
  }
  deleteProduct(){
    if(this.selectedRow.length) {
      const data = this.selectedRow[0];
      const dialogRef = this.dialog.open(ConfirmModalComponent, {
        width: '700px',
        data: {
          userDetails: data,
          type:'user',
          message:"Are you sure you want to permanently delete the selected product?"
        }
      });

      dialogRef.afterClosed().subscribe((result) => {
        if (result === 'delete') {
          this.ngOnInit();
        }
        this.param.api.deselectAll();
        this.onGridReady(this.param);
      });
    }
  }

  getRowClass(params) {
    return params.node.hovered ? 'hovered-row' : '';
  }

  onGridReady(params) {
    console.log("Grid ready:", params);
    if(this.params === undefined || this.params === null) {
      this.params = params;
    }
    this.params.api.showLoadingOverlay();
    // this.service.getAllProductDetails().subscribe((res) => {
    //     if (res) {
    //             this.isLoadingResults = false;
    //             this.data = res.result.data;
    //             this.resultsLength = res.result.data.length;
    //             this.params.api.hideOverlay();
    //             // this.params.api.setRowData(this.data, this.resultsLength);
    //             this.rowData = this.data;
    //     }
    //   }, (error) => {
    //           this.isLoadingResults = false;
    //           this.params.api.hideOverlay();
    //           console.error("Error occured while fetching all users",error?.errorMessage?.errorMessage);
    //           this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
    //             duration: 5000
    //           });
    //   })
    //   this.consentStyle()

      params.api.sizeColumnsToFit();
      params.api.setDatasource(this.getProducts());
  }

  dateValueFormatter(params) {
    // Apply the DatePipe for date formatting      
    if(params.value !== null) {
      const date = params?.value?.split('T')[0];
      return moment(date).format('MMM DD, yyyy');
    }else{
      return '-'
    }
   
  }

  totalConsent(env) {
    return env?.data?.productDetail?.length
  }

  statusConvert(param){
    const type = this.titlecasePipe.transform(param.value) || '-';
    if(type == 'Active'){
      return `<span style="
      padding: 5px 11px;
    font-size: 13px;
    border-radius: 20px;
    background: #DBFDD8;
    color: #259F31;
      ">
      ${type}
      </span>`
    }
    else{
      return `<span style="
      padding: 5px 11px;
    font-size: 13px;
    border-radius: 20px;
    background: #FFB6B6;
    color: #BA0D0D;
    ">
      ${type}
      </span>`
    }
  }

  onRowClicked(event) {
    this.router.navigateByUrl(`fiu/products/${event.data.product_id}`);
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
  
  onSelectionChanged(event) {
    this.selectedRow = []
    this.selectedRow = event.api.getSelectedRows();
    console.log("event",event.api.getSelectedRows())
    this.param = event;
  }

  checkPermission(permission: string): boolean {
    return checkPermission(permission);
  }

  getProducts() {
    const dataSource = {
      getRows: (params: IGetRowsParams) => {
        this.info = 'Getting datasource rows, start: ' + params.startRow + ', end: ' + params.endRow;
 //     console.log('Fetching rows', params);
          console.log('params',params.filterModel)
          const filterParams = Object.entries(params.filterModel as { [key: string]: { filter: string , dateFrom: string} })
          .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value.filter ? value.filter : value.dateFrom)}`)
          .join('&');

          let url;
          if(!filterParams) {
            url = `${this.apiSixUrl}${this.commonURL}${getAllProductDetails}?page=${params.endRow / this.default_page_size}`
          }else if(filterParams) {
            url = `${this.apiSixUrl}${this.commonURL}${getAllProductDetails}?page=${params.endRow / this.default_page_size}&${filterParams}`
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
}
