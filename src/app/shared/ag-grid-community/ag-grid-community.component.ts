import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, ElementRef, Input, OnInit, Renderer2 } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { ColDef, IDatasource, IGetRowsParams } from 'ag-grid-community';
import { DeviceDetectorService } from 'ngx-device-detector';
import { aggregators, AnalyticalReports, consents, fiRequests } from 'src/app/api-endpoints/api-endpoints';
import { FipService } from 'src/app/service/FIP/fip.service';
import { ConsentService } from 'src/app/service/consent.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-ag-grid-community',
  templateUrl: './ag-grid-community.component.html',
  styleUrls: ['./ag-grid-community.component.scss']
})
export class AgGridCommunityComponent implements OnInit{
  info: string;
  constructor(
    private http: HttpClient,
    private el: ElementRef,
    private renderer: Renderer2,
    private consentService: ConsentService,
    private router: Router,
    private deviceService: DeviceDetectorService,
    private snackbar: MatSnackBar,
    private fipService : FipService,
    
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
  // public overlayLoadingTemplate =
  // '<object style="position:absolute;top:50%;left:50%;transform:translate(-50%, -50%) scale(2)"><mat-spinner></mat-spinner></object>';
  public overlayNoRowsTemplate =
    '<span></span>';
  @Input() columnDefss;
  @Input() apiUrl;
  @Input() type;
  @Input() tableHeight;
  @Input() rowHeight = 60;

  columnDefs: ColDef[];
  rowData = [];
  defaultColDef = {
    sortable: true,
   
    flex: 1,
    minWidth: 170,
    resizable: true
  };
  constentStyleData;
  gridOptions: object = {};
  params;
  isDesktopDevice: boolean = false;
  isMobile: boolean = false;
  isTablet: boolean = false;
  isRefresh:boolean = false;
  currentPage = 1;
  pageSize = 10; // Change as needed
  totalPages = 1;
  gridApi;
  dataSource: IDatasource;
  default_page_size : number = environment.default_page_size;
  apiSixUrl : string = environment.apiSixUrl;
  commonURL : string = environment.commonUrl;
  ngOnInit(): void {
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();

    this.columnDefs = this.columnDefss;
  }

  getRowClass(params) {
    return params.node.hovered ? 'hovered-row' : '';
  }

  onGridReady(param) {
    console.log("rowdata :72",this.rowData);
    console.log("this.type",this.type)
    this.params = param;
    this.gridApi = param.api
    this.params.api.showLoadingOverlay();

    if (this.type === 'consent') {
      

      // <---  NON CUBEJS API INTEGRATION --->
      // this.consentService.getAllConsents().subscribe(
      //   (data) => {
      //     // Handle the data returned by the service
      //     // this.params.api!.setRowData(data.result.data, data.result.data.total);  // old version
      //     this.rowData = data.result.data;   // new ag grid version changes
      //     this.consentStyle()
      //   },
      //   (error) => {
      //     // Handle errors
      //     console.error('Error fetching consents:', error);
      //     this.params.api.hideOverlay();

      //     this.consentStyle()
      //   }
      // );
      // this.gridApi.setDatasource(this.getDataSource());
      // this.dataSource = {
      //   getRows: (params: IGetRowsParams) => {
      //     console.log('Fetching rows', params);
  
      //     const pageSize = params.endRow - params.startRow;
      //     const currentPage = params.startRow / pageSize;
  
      //     this.http
      //       .get(`https://api.example.com/users?page=${currentPage}&size=${pageSize}`)
      //       .subscribe((response: any) => {
      //         params.successCallback(response.data, response.totalRecords);
      //       });
      //   }
      // };

      console.log("onGridReady-->",param)
      param.api.sizeColumnsToFit();
      param.api.setDatasource(this.getDataSource());
    } else if (this.type === 'FI') {
      

      //  <---  NON CUBJEJS API INTIGRATION  --->

      // this.consentService.getAllFIdata().subscribe(
      //   (data) => {
      //     // this.params.api!.setRowData(data.result.data, data.result.data.total);
      //     this.rowData = data.result.data;
      //     this.consentStyle()
      //   },
      //   (error) => {
      //     console.error('Error fetching consents:', error);
      //     this.params.api.hideOverlay();

      //     this.consentStyle()
      //   }
      // );
      param.api.sizeColumnsToFit();
      param.api.setDatasource(this.getFIDataSource());
    } else if (this.type === 'product') {
      this.consentService.getAllProductDetails().subscribe((res) => {
        if (res) {
          // this.params.api.setRowData(res.result.data, res.result.data.length);
          this.rowData = res.result.data;
          this.consentStyle();
        }
      }, (error) => {
        this.params.api.hideOverlay();
        this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
          duration: 5000
        });
      })
      this.consentStyle();
    } else if (this.type === 'fipLinkAccounts') {
      this.fipService.getFipLinkedAccount().subscribe((res) => {
        if (res) {
          // const data = res.result.data;
          // const resultsLength = res.result.data.length;
          // this.params.api!.setRowData(data, resultsLength);
          this.rowData = res.result.data;
        }
      }, (error) => {
        this.params.api.hideOverlay();
        this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
          duration: 5000
        });
      })
      this.consentStyle();
    }
    else if (this.type === 'consentFip') {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      this.http.get<any[]>(`${environment.fipApiUrl}${consents}`) //CHNAGE FOR VERSION UPDATION '/api/fiu/v1/consents' 
        .subscribe(
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          async (data: any) => {            
            // this.params.api!.setRowData(data.result.data, data.result.data.total);
            this.rowData = data.result.data;
            this.consentStyle()
          },
          () => {
            this.params.api.hideOverlay();

            this.consentStyle()
          }
        );
    }
    else if (this.type === 'DataRequestFip') {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      this.http.get<any[]>(`${environment.fipApiUrl}${fiRequests}`) //CHNAGE FOR VERSION '/api/fip/v1/fi/requests'
        .subscribe(
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          (data: any) => {

            // this.params.api!.setRowData(data?.result?.data, data?.result?.data?.totalCount);
            this.rowData = data.result.data;
            // this.appTheme();
            this.consentStyle();
            this.params.api.hideOverlay();
          },
          () => {
            this.params.api.hideOverlay();

            this.consentStyle()
          }
        );
    } else if (this.type === 'analyticalReport') {
      
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      // this.consentService.getAnalyticalReport().subscribe((res:any) => {
      //   if (res) {
      //     console.log("response 181: ",res);
          
      //     // this.params.api.setRowData(res.data, res.data.length);
      //     // Transform the data
      //   const rowData = res.data.map(item => {
      //     return item.records.map(record => ({
      //         consentHandle: item.consentHandle,
      //         customer_id: record.customer_id,
      //         timestamp: record.timestamp,
      //         comparison_status: record.comparison_status || null, 
      //         last_6_months_status: record.last_6_months_status || null, 
      //         action: record.action || null ,
      //         customer_ref: record.customer_ref || null
      //     }));
      // }).flat(); // Flatten the array

      // // this.params.api.setRowData(rowData);
      // this.rowData = rowData;
      //     this.consentStyle();
      //   }
      // }, (error) => {
      //   this.params.api.hideOverlay();
      //   this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
      //     duration: 5000
      //   });
      // })
      // this.consentStyle();
      param.api.sizeColumnsToFit();
      param.api.setDatasource(this.getAnalyticalReports());
    //   this.rowData=[      
    //     {consent_handle:'53647edfdgdffdss',customer_id:'gjhsajkshahu',last_updated_date:'24 oct 2023',status:'Surpluse',last_6_months_status:'1,2,3,6,4,',Action:'Action'},
    // ]
      console.log("rowdata : 178",this.rowData);
      
    }  else if (this.type === 'aggregator') {
      
      param.api.sizeColumnsToFit();
      param.api.setDatasource(this.getAggregator());
    //   this.rowData=[      
    //     {consent_handle:'53647edfdgdffdss',customer_id:'gjhsajkshahu',last_updated_date:'24 oct 2023',status:'Surpluse',last_6_months_status:'1,2,3,6,4,',Action:'Action'},
    // ]
      console.log("rowdata : 178",this.rowData);
      
    } 
    else {
      this.rowHeight = 50;
      const headers = new HttpHeaders({
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
        'permissions': `['home:read']`
      });
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      this.http.get<any[]>(this.apiUrl, { headers })
        .subscribe(
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          async (data: any) => {
            // this.params.api!.setRowData(data.result.data, data.result.totalCount);
            this.rowData = data.result.data;
          },
          (error) => {
            this.params.api.hideOverlay();
            this.snackbar.open(error.error, 'Dismiss', {
              duration: 5000
            });
          }
        );
      this.consentStyle();
    }
  }
//  <--------------->


  consentStyle() {
    // this.constentStyleData = window.localStorage.getItem('theme') ? JSON.parse(window.localStorage.getItem('theme')) : '';
    // this.appTheme();
    console.log("set", this.constentStyleData)
    if (this.constentStyleData?.body?.textColor || this.constentStyleData?.body?.fontsFamily) {
      const agHeaderElements = this.el.nativeElement.querySelectorAll('.ag-header-cell-text');
      agHeaderElements.forEach((element: HTMLElement) => {
        this.renderer.setStyle(element, 'color', this.constentStyleData?.body?.textColor);
        this.renderer.setStyle(element, 'font-family', this.constentStyleData?.body?.fontsFamily);
      });

      const data = document.getElementById('agGrid') as HTMLElement
      data?.style?.setProperty('--ag-data-color', this.constentStyleData?.body?.textColor)
      data?.style?.setProperty('font-family', this.constentStyleData?.body?.fontsFamily);
    }
    if (this.constentStyleData?.body?.accentColor || this.constentStyleData?.body?.fontsFamily) {
      // Loop through the elements and set styles
      const agHeaderElements = this.el.nativeElement.querySelectorAll('.ag-header');
      agHeaderElements.forEach((element: HTMLElement) => {
        this.renderer.setStyle(element, 'background-color', this.constentStyleData?.body?.accentColor);
        this.renderer.setStyle(element, 'font-family', this.constentStyleData?.body?.fontsFamily);
      });
    }
  }



  onRowClicked(event) {
    console.log("event", event)
    if (this.type === 'consent') {
      if (event.event.target.className !== 'material-icons-outlined') {
        if (this.router.url.includes('fiu')) {
          const dtata_id = event.data.correlation_id
          this.router.navigateByUrl(`fiu/consents/${event.data.consent_request_id}`, { state: { dtata_id:dtata_id ,  } });
        } else {
          this.router.navigateByUrl(`fip/consents/${event.data.consentId}`);
        }
      }
    } else if (this.type === 'product') {
      if (event.event.target.className !== 'material-icons-outlined') {
        this.router.navigate(["/fiu/product/addProduct"], { queryParams: { product_id: event.data.product_id } });
      }
    } else if (this.type === 'fipLinkAccounts') {
      this.router.navigateByUrl('fip/linked-account/' + `${event.data.RefNumber}`);
    } else if (this.type === 'aggregator') {
      if (event.event.target.ariaColIndex && event.event.target.ariaColIndex !== '4') {
        this.router.navigateByUrl('fiu/aggregators/' + `${event.data.aggregator_id}`);
      }
    } else if (this.type === 'FI') {
      if (event.event.target.className !== 'material-icons-outlined')
        this.router.navigateByUrl('fiu/requests/' + `${event.data.session_id}`);
    }else if (this.type === 'analyticalReport') {
      if (event.event.target.className !== 'material-icons-outlined') {
        this.router.navigateByUrl('/fiu/analytical_report/' + `${event.data.consentHandle}`);
      }
    } 
  }
  refreshGrid() {
    this.isRefresh = true;
    // this.params.api.showLoadingOverlay();
    if(this.type === 'consent'){
      // this.params.api!.setRowData([]);
      this.rowData = []
      this.params.api.setDatasource(this.getDataSource());
       this.consentStyle()
      this.isRefresh = false;
      // this.consentService.getAllConsents().subscribe(
      //   (data) => {
      //     // Handle the data returned by the service
      //     // this.params.api!.setRowData(data.result.data, data.result.data.total);
      //     this.rowData = data.result.data;
      //     this.consentStyle()
      //     this.isRefresh = false;
      //   },
      //   (error) => {
      //     // Handle errors
      //     console.error('Error fetching consents:', error);
      //     this.params.api.hideOverlay();
      //     this.consentStyle()
      //   }
      // );
    }else if(this.type === 'FI'){
      // this.params.api!.setRowData([]);
      this.rowData = []
      // this.consentService.getAllFIdata().subscribe(
      //   (data) => {
      //     // this.params.api!.setRowData(data.result.data, data.result.data.total);
      //     this.rowData = data.result.data
      //     this.consentStyle();
      //     this.isRefresh = false;
      //   },
      //   (error) => {
      //     console.error('Error fetching consents:', error);
      //     this.params.api.hideOverlay();
      //     this.consentStyle()
      //   }
      // );
      this.params.api.setDatasource(this.getFIDataSource());
       this.consentStyle()
      this.isRefresh = false;
    }
    
  }

  getDataSource() {
    const dataSource = {
      getRows: (params: IGetRowsParams) => {
        this.info = 'Getting datasource rows, start: ' + params.startRow + ', end: ' + params.endRow;
        console.log('Fetching rows', this.info);
        console.log('params',params.filterModel)
        const filterParams = Object.entries(params.filterModel as { [key: string]: { filter: string , dateFrom: string} })
        .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value.filter ? value.filter : value.dateFrom)}`)
        .join('&');

        let url;
        if(!filterParams) {
          url = `${this.apiSixUrl}${this.commonURL}${consents}?page=${params.endRow / this.default_page_size}`
        }else if(filterParams) {
          url = `${this.apiSixUrl}${this.commonURL}${consents}?page=${params.endRow / this.default_page_size}&${filterParams}`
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

  getFIDataSource() {
    const dataSource = {
      getRows: (params: IGetRowsParams) => {
        this.info = 'Getting datasource rows, start: ' + params.startRow + ', end: ' + params.endRow;
          console.log('Fetching rows', this.info);
          console.log('params',params.filterModel)
          const filterParams = Object.entries(params.filterModel as { [key: string]: { filter: string , dateFrom: string} })
          .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value.filter ? value.filter : value.dateFrom)}`)
          .join('&');

          let url;
          if(!filterParams) {
            url = `${this.apiSixUrl}${this.commonURL}${fiRequests}?page=${params.endRow / this.default_page_size}`
          }else if(filterParams) {
            url = `${this.apiSixUrl}${this.commonURL}${fiRequests}?page=${params.endRow / this.default_page_size}&${filterParams}`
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
  

  getAnalyticalReports() {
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
            url = `${this.apiSixUrl}${this.commonURL}${AnalyticalReports}?page=${params.endRow / this.default_page_size}`
          }else if(filterParams) {
            url = `${this.apiSixUrl}${this.commonURL}${AnalyticalReports}?page=${params.endRow / this.default_page_size}&${filterParams}`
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
  getAggregator() {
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
            url = `${this.apiSixUrl}${this.commonURL}${aggregators}?page=${params.endRow / this.default_page_size}`
          }else if(filterParams) {
            url = `${this.apiSixUrl}${this.commonURL}${aggregators}?page=${params.endRow / this.default_page_size}&${filterParams}`
          }
          // const currentPage = params.startRow / pageSize;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        this.http.get<any[]>(`${url}`)
          .subscribe(
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (response: any) => {
              // params.successCallback(data.result.data.data, data.result.totalCount);
              const rowData = response?.result?.data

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