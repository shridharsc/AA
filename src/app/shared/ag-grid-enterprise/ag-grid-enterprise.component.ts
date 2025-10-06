import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Component, ElementRef, Input, Renderer2 } from '@angular/core';
import { Router } from '@angular/router';
import { ColDef } from 'ag-grid-community';
import moment from 'moment';
import { ConsentService } from 'src/app/service/consent.service';
import { environment } from 'src/environments/environment';
// import { LicenseManager } from 'ag-grid-enterprise'
import { MatSnackBar } from '@angular/material/snack-bar';
import { FipService } from 'src/app/service/FIP/fip.service';

// LicenseManager.setLicenseKey("[TRIAL]_this_AG_Grid_Enterprise_key_( AG-048514 )_is_granted_for_evaluation_only___Use_in_production_is_not_permitted___Please_report_misuse_to_( legal@ag-grid.com )___For_help_with_purchasing_a_production_key_please_contact_( info@ag-grid.com )___All_Front-End_JavaScript_developers_working_on_the_application_would_need_to_be_licensed___This_key_will_deactivate_on_( 30 November 2023 )____[v2]_MTcwMTMwMjQwMDAwMA==3a47625d2e0529ecda3d7731f0725d5f")

@Component({
  selector: 'app-ag-grid-enterprise',
  templateUrl: './ag-grid-enterprise.component.html',
  styleUrls: ['./ag-grid-enterprise.component.scss']
})
export class AgGridEnterpriseComponent {
  constructor(
    private http: HttpClient,
    private el: ElementRef,
    private renderer: Renderer2,
    private consentService: ConsentService,
    private router: Router,
    private snackbar: MatSnackBar,
    private fipService:FipService,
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
  @Input() columnDefss;
  @Input() apiUrl;
  @Input() type;
  @Input() tableHeight;
  @Input() rowHeight = 60;
  columnDefs: ColDef[];
  rowData = [];
  defaultColDef = {
    sortable: true,
    // filter: true,
    // enableRowGroup: true,
    flex: 1,
    minWidth: 170,
    resizable: true
  };
  constentStyleData;
  gridOptions: object = {};
  ngOnInit(): void {
    console.log("columnDefss",this.columnDefss)
    console.log("apiUrl",this.apiUrl)

    this.columnDefs = this.columnDefss;
  }

  getRowClass(params) {
    return params.node.hovered ? 'hovered-row' : '';
  }

  onGridReady(param) {
    param.api.setServerSideDatasource(this.getDataSource());
    console.log("onGridReady------>")
  }


   getDataSource() {
    if(this.type === 'consent') {
      if(this.router.url.includes('fiu')) {
      const dataSource = {
        getRows: (params) => {
          console.log("params.endRow", params)
          console.log('Getting datasource rows, start: ' + params.request.startRow + ', end: ' + params.request.endRow);
          if (Object.keys(params.request.filterModel).length > 0 || Object.keys(params.request.sortModel).length > 0) {
            const headers = new HttpHeaders({
              Authorization: environment.cubeAuthorizationToken //'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE2OTIxNjc3NjF9.wTI9BSNdoiX42o5UOaCrqSSw0uLcG-NSU5Gjk9_fk78'
            });
            const filterArray = []
            Object.keys(params.request.filterModel).map(res => {
              const array = []
              if (params.request.filterModel[res].dateFrom) {
                params.request.filterModel[res].filter = moment(params.request.filterModel[res].dateFrom).format('YYYY-MM-DD')
              }
              if (params.request.filterModel[res].type === "inRange") {
                array.push(params.request.filterModel[res].dateFrom)
                array.push(params.request.filterModel[res].dateTo)
              } else {
                array.push(params.request.filterModel[res].filter)
              }
              if (params.request.filterModel[res].type === 'notEqual') {
                params.request.filterModel[res].type = 'notEquals'
              } else if (params.request.filterModel[res].type === 'greaterThan') {
                params.request.filterModel[res].type = 'afterDate'
              } else if (params.request.filterModel[res].type === 'lessThan') {
                params.request.filterModel[res].type = 'beforeDate'
              } else if (params.request.filterModel[res].type === 'inRange') {
                params.request.filterModel[res].type = 'inDateRange'
              }
              const filterdata = {
                "member": "consent_request_replica." + res,
                "operator": params.request.filterModel[res].type,
                "values": array
              }
              filterArray.push(filterdata);
            })
  
            let orders = {}
  
            Object.keys(params.request.sortModel).map((res )=> {
              console.log("res--->",res)
            
              const dataKey = 'consent_request_replica.'+ params.request.sortModel[res].colId
              orders[dataKey]= params.request.sortModel[res].sort
      
              // filterArray.push(filterdata);
            })
            if(Object.keys(params.request.sortModel).length === 0) {
              orders =  {
                "consent_request_replica.timestamp": "desc"
              }
            }
            console.log("Object.keys(obj)", Object.keys(params.request.filterModel))
            const filter = {
              "dimensions": [
                "consent_request_replica.timestamp",
                "consent_request_replica.consent_types",
                "consent_request_replica.fi_types",
                "consent_request_replica.id",
                "consent_request_replica.consent_status",
                "consent_request_replica.customer_id",
                "consent_request_replica.aggregator_id",
                "consent_request_replica.consent_start",
                "consent_request_replica.consent_expiry",
                "consent_request_replica.consent_request_id",
                "consent_request_replica.consent_handle",
              ],
              "order":orders,
              "filters": filterArray,
              "limit": params.request.endRow,
              "offset": params.request.startRow,
            }
            const queryParams = new HttpParams()
              .set('query', JSON.stringify(filter)) // Add your query parameters here
            const requestOptions = {
              headers: headers,
              params: queryParams
            };
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            this.http.get<any[]>(`${this.apiUrl}`, requestOptions)
              .subscribe(
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                async (data: any) => {
                  console.log("data", data)
                  if(data.error) {
                    this.snackbar.open(data.error, 'Dismiss', {
                      duration: 5000
                    });
                  }
                  const modifiedResponse = data.data.map(obj =>
                    this.removePrefixFromKeys(obj)
                  );
                  params.successCallback(modifiedResponse, data.total);
                },
                () => {
                  params.failCallback();
                }
              );
          } else {
            console.log("params", params)
            const headers = new HttpHeaders({
              Authorization: environment.cubeAuthorizationToken //'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE2OTIxNjc3NjF9.wTI9BSNdoiX42o5UOaCrqSSw0uLcG-NSU5Gjk9_fk78'
            });
            const filter = {
              "dimensions": [
                "consent_request_replica.timestamp",
                "consent_request_replica.consent_types",
                "consent_request_replica.fi_types",
                "consent_request_replica.id",
                "consent_request_replica.consent_status",
                "consent_request_replica.customer_id",
                "consent_request_replica.aggregator_id",
                "consent_request_replica.consent_start",
                "consent_request_replica.consent_expiry",
                "consent_request_replica.consent_request_id",
                "consent_request_replica.consent_handle",
              ],
              "order": {
                "consent_request_replica.timestamp": "desc"
              },
              "limit": params.request.endRow,
              "offset": params.request.startRow,
            }
            const queryParams = new HttpParams()
              .set('query', JSON.stringify(filter))
            const requestOptions = {
              headers: headers,
              params: queryParams
            };
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            this.http.get<any[]>(`${this.apiUrl}`, requestOptions)
              .subscribe(
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                async (data: any) => {
                  console.log("data", data)
                  const modifiedResponse = data?.data?.map(obj =>
                    this.removePrefixFromKeys(obj)
                  );
                  params.successCallback(modifiedResponse, data.total);
                  this.consentStyle()
                },
                () => {
                  params.failCallback();
                  this.consentStyle()
                }
              );
          }
        },
      };
      return dataSource;
      }else {
        const dataSource = {
          getRows: (params) => {
            console.log("params.endRow", params)
            // this.info = 'Getting datasource rows, start: ' + params.request.startRow + ', end: ' + params.request.endRow;
            if (Object.keys(params.request.filterModel).length > 0) {
              const headers = new HttpHeaders({
                Authorization: environment.cubeAuthorizationToken //'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE2OTIxNjc3NjF9.wTI9BSNdoiX42o5UOaCrqSSw0uLcG-NSU5Gjk9_fk78'
              });
              const filterArray = []
              Object.keys(params.request.filterModel).map(res => {
                const array = []
                if (params.request.filterModel[res].dateFrom) {
                  params.request.filterModel[res].filter = moment(params.request.filterModel[res].dateFrom).format('YYYY-MM-DD')
                }
                if (params.request.filterModel[res].type === "inRange") {
                  array.push(params.request.filterModel[res].dateFrom)
                  array.push(params.request.filterModel[res].dateTo)
                } else {
                  array.push(params.request.filterModel[res].filter)
                }
                if (params.request.filterModel[res].type === 'notEqual') {
                  params.request.filterModel[res].type = 'notEquals'
                } else if (params.request.filterModel[res].type === 'greaterThan') {
                  params.request.filterModel[res].type = 'afterDate'
                } else if (params.request.filterModel[res].type === 'lessThan') {
                  params.request.filterModel[res].type = 'beforeDate'
                } else if (params.request.filterModel[res].type === 'inRange') {
                  params.request.filterModel[res].type = 'inDateRange'
                }
                const filterdata = {
                  "member": "consent_request_replica." + res,
                  "operator": params.request.filterModel[res].type,
                  "values": array
                }
                filterArray.push(filterdata);
              })
              console.log("Object.keys(obj)", Object.keys(params.request.filterModel))
              const filter = {
                "dimensions": [
                  "consent_request_replica.timestamp",
                  "consent_request_replica.consent_types",
                  "consent_request_replica.fi_types",
                  "consent_request_replica.id",
                  "consent_request_replica.consent_status",
                  "consent_request_replica.customer_id",
                  "consent_request_replica.aggregator_id",
                  "consent_request_replica.consent_start",
                  "consent_request_replica.consent_expiry",
                  "consent_request_replica.consent_request_id"
                ],
                "filters": filterArray,
                "limit": params.request.endRow,
                "offset": params.request.startRow,
              }
              const queryParams = new HttpParams()
                .set('query', JSON.stringify(filter)) // Add your query parameters here
              const requestOptions = {
                headers: headers,
                params: queryParams
              };
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              this.http.get<any[]>(`${environment.cubeUrl}`, requestOptions)
                .subscribe(
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  async (data: any) => {
                    console.log("data", data)
                    const modifiedResponse = data.data.map(obj =>
                      this.removePrefixFromKeys(obj)
                    );
                    params.successCallback(modifiedResponse, data.total);
                  },
                  () => {
                    params.failCallback();
                  }
                );
            } else {
              console.log("params", params)
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          this.http.get<any[]>(`${environment.fipApiUrl}/api/fip/v1/consents`)
            .subscribe(
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              async (data: any) => {
                console.log("data", data)
                params.successCallback(data.result.data, data.result.totalCount);
              },
              () => {
                params.failCallback();
              }
            );
            }
          },
        };
        return dataSource;
      }
    }else if(this.type === 'FI') {
      if(this.router.url.includes('fiu')) {
      const dataSource = {
        getRows: (params) => {
          console.log("params--->", params)
          console.log('Getting datasource rows, start: ' + params.request.startRow + ', end: ' + params.request.endRow);
          if (Object.keys(params.request.filterModel).length > 0 || Object.keys(params.request.sortModel).length > 0) {
            const headers = new HttpHeaders({
              Authorization: environment.cubeAuthorizationToken //'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE2OTIxNjc3NjF9.wTI9BSNdoiX42o5UOaCrqSSw0uLcG-NSU5Gjk9_fk78'
            });
            const filterArray = []
  
            Object.keys(params.request.filterModel).map(res => {
              const array = []
              if (params.request.filterModel[res].dateFrom) {
                params.request.filterModel[res].filter = moment(params.request.filterModel[res].dateFrom).format('YYYY-MM-DD')
              }
              if (params.request.filterModel[res].type === "inRange") {
                array.push(params.request.filterModel[res].dateFrom)
                array.push(params.request.filterModel[res].dateTo)
              } else {
                array.push(params.request.filterModel[res].filter)
              }
              if (params.request.filterModel[res].type === 'notEqual') {
                params.request.filterModel[res].type = 'notEquals'
              } else if (params.request.filterModel[res].type === 'greaterThan') {
                params.request.filterModel[res].type = 'afterDate'
              } else if (params.request.filterModel[res].type === 'lessThan') {
                params.request.filterModel[res].type = 'beforeDate'
              } else if (params.request.filterModel[res].type === 'inRange') {
                params.request.filterModel[res].type = 'inDateRange'
              }
              const filterdata = {
                "member": "fi_request_replica." + res,
                "operator": params.request.filterModel[res].type,
                "values": array
              }
              filterArray.push(filterdata);
            })
  
            let orders = {}
  
            Object.keys(params.request.sortModel).map((res )=> {
              console.log("res--->",res)
            
              const dataKey = 'fi_request_replica.'+ params.request.sortModel[res].colId
              orders[dataKey]= params.request.sortModel[res].sort
      
              // filterArray.push(filterdata);
            })
            if(Object.keys(params.request.sortModel).length === 0) {
              orders =  {
                "fi_request_replica.timestamp": "desc"
              }
            }
            console.log("Object.keys(obj)", Object.keys(params.request.filterModel))
            const filter = {
              "dimensions": [
                "fi_request_replica.customer_id",
                "fi_request_replica.aggregator_id",
                "fi_request_replica.session_id",
                "fi_request_replica.fi_data_range_from",
                "fi_request_replica.fi_data_range_to",
                "fi_request_replica.session_status"
              ],
              "order":orders,
              "filters": filterArray,
              "limit": params.request.endRow,
              "offset": params.request.startRow,
            }
            const queryParams = new HttpParams()
              .set('query', JSON.stringify(filter)) // Add your query parameters here
            const requestOptions = {
              headers: headers,
              params: queryParams
            };
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            this.http.get<any[]>(`${environment.cubeUrl}`, requestOptions)
              .subscribe(
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                async (data: any) => {
                  console.log("data", data)
                  console.log("data", data)
                  const modifiedResponse = data?.data?.map(obj =>
                    this.removePrefixFromKeys(obj)
                  );
                  params.successCallback(modifiedResponse, data.total);
                  this.consentStyle()
                },
                () => {
                  params.failCallback();
                }
              );
          }
          else {
            console.log("params", params)
            const headers = new HttpHeaders({
              Authorization: environment.cubeAuthorizationToken //'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE2OTIxNjc3NjF9.wTI9BSNdoiX42o5UOaCrqSSw0uLcG-NSU5Gjk9_fk78'
            });
            const filter = {
              "dimensions": [
                "fi_request_replica.customer_id",
                "fi_request_replica.aggregator_id",
                "fi_request_replica.session_id",
                "fi_request_replica.fi_data_range_from",
                "fi_request_replica.fi_data_range_to",
                "fi_request_replica.session_status"
              ],
              "order": {
                "fi_request_replica.timestamp": "desc"
              },
              "limit": params.request.endRow,
              "offset": params.request.startRow,
            }
            const queryParams = new HttpParams()
              .set('query', JSON.stringify(filter))
            const requestOptions = {
              headers: headers,
              params: queryParams
            };
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            this.http.get<any[]>(`${environment.cubeUrl}`,requestOptions)
              .subscribe(
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                (data: any) => {
                  console.log("data", data)
                  const modifiedResponse = data?.data?.map(obj =>
                    this.removePrefixFromKeys(obj)
                  );
                  params.successCallback(modifiedResponse, data?.totalCount);
                  // this.appTheme();
                  this.consentStyle();
                },
                () => {
                  params.failCallback();
                  this.consentStyle()
                }
              );
          }
        },
      };
      return dataSource;
      }else {
        const dataSource = {
          getRows: (params) => {
            console.log("params--->", params)
            // this.info = 'Getting datasource rows, start: ' + params.startRow + ', end: ' + params.endRow;
            if (Object.keys(params.request.filterModel).length > 0) {
              const headers = new HttpHeaders({
                Authorization: environment.cubeAuthorizationToken //'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE2OTIxNjc3NjF9.wTI9BSNdoiX42o5UOaCrqSSw0uLcG-NSU5Gjk9_fk78'
              });
              const filterArray = []
    
              Object.keys(params.request.filterModel).map(res => {
                const array = []
                if (params.request.filterModel[res].dateFrom) {
                  params.request.filterModel[res].filter = moment(params.request.filterModel[res].dateFrom).format('YYYY-MM-DD')
                }
                if (params.request.filterModel[res].type === "inRange") {
                  array.push(params.request.filterModel[res].dateFrom)
                  array.push(params.request.filterModel[res].dateTo)
                } else {
                  array.push(params.request.filterModel[res].filter)
                }
                if (params.request.filterModel[res].type === 'notEqual') {
                  params.request.filterModel[res].type = 'notEquals'
                } else if (params.request.filterModel[res].type === 'greaterThan') {
                  params.request.filterModel[res].type = 'afterDate'
                } else if (params.request.filterModel[res].type === 'lessThan') {
                  params.request.filterModel[res].type = 'beforeDate'
                } else if (params.request.filterModel[res].type === 'inRange') {
                  params.request.filterModel[res].type = 'inDateRange'
                }
                const filterdata = {
                  "member": "consent_request_replica." + res,
                  "operator": params.request.filterModel[res].type,
                  "values": array
                }
                filterArray.push(filterdata);
              })
              console.log("Object.keys(obj)", Object.keys(params.request.filterModel))
              const filter = {
                "dimensions": [
                  "fi_request_replica.id",
                  "fi_request_replica.consent_status",
                  "fi_request_replica.customer_id",
                  "fi_request_replica.aggregator_id",
                  "fi_request_replica.sessionId",
                  "fi_request_replica.fi_start",
                  "fi_request_replica.fi_expiry",
                  "fi_request_replica.FIStatus"
                ],
                "filters": filterArray,
                "limit": params.request.endRow,
                "offset": params.request.startRow,
              }
              const queryParams = new HttpParams()
                .set('query', JSON.stringify(filter)) // Add your query parameters here
              const requestOptions = {
                headers: headers,
                params: queryParams
              };
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              this.http.get<any[]>(`${environment.cubeUrl}`, requestOptions)
                .subscribe(
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  async (data: any) => {
                    console.log("data", data)
                    const modifiedResponse = data.data.map(obj =>
                      this.removePrefixFromKeys(obj)
                    );
                    params.successCallback(modifiedResponse, data.total);
                  },
                  () => {
                    params.failCallback();
                  }
                );
            }
            else {
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              this.http.get<any[]>(`${environment.fipApiUrl}/api/fip/v1/fi/requests`)
              .subscribe(
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                (data: any) => {
                  params.successCallback(data.result.data, data.result.totalCount);
                },
                () => {
                  params.failCallback();
                }
              );
            }
          },
        };
        return dataSource;
      }
    }else if(this.type === 'product') {
      const dataSource = {
        getRows: (params) => {
            console.log("params", params)
            this.consentService.getAllProductDetails().subscribe((res) => {
                if (res) {
                  const data = res.result.data;
                  const resultsLength = res.result.data.length;
                  console.log("this.data",data)
                  params.successCallback(data, resultsLength);
                  this.consentStyle();
                }
              }, () => {
                // console.error("Error occured while fetching all users",error?.errorMessage?.message);
                params.failCallback();
              })
              this.consentStyle();
        },
      };
      return dataSource;
    }else if(this.type === 'fipLinkAccounts') {
      const dataSource = {
        getRows: (params) => {
            console.log("params", params)
            this.fipService.getFipLinkedAccount().subscribe((res) => {
                if (res) {
                  const data = res.result.data;
                  const resultsLength = res.result.data.length;
                  console.log("this.data",data)
                  params.successCallback(data, resultsLength);
                  this.consentStyle();
                }
              }, (error) => {
                console.error("Error occured while fetching all users",error?.errorMessage?.errorMessage);
                params.failCallback();
              })
              this.consentStyle();
        },
      };
      return dataSource;
    }else {
      this.rowHeight = 60;
      const dataSource = {
        getRows: (params) => {
            console.log("params", params)
            const headers = new HttpHeaders({
              'Authorization': `Bearer ${localStorage.getItem('token')}`,
              'permissions': `['home:read']`
            });
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            this.http.get<any[]>(this.apiUrl,{ headers })
              .subscribe(
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                async (data: any) => {
                  console.log("data", data)
                  params.successCallback(data.result.data, data.result.totalCount);
                },
                () => {
                  params.failCallback();
                }
              );
        },
      };
      this.consentStyle();
      return dataSource;
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  removePrefixFromKeys(obj: { [key: string]: any }) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const newObj: { [key: string]: any } = {};
    for (const key in obj) {
      const newKey = key.split('.')[1];
      newObj[newKey] = obj[key];
    }
    return newObj;
  }

  consentStyle() {
    // this.constentStyleData = window.localStorage.getItem('theme') ? JSON.parse(window.localStorage.getItem('theme')) : '';
    // this.appTheme();
    console.log("set",this.constentStyleData)
    if(this.constentStyleData.textColor || this.constentStyleData.fontsFamily) {
      const agHeaderElements = this.el.nativeElement.querySelectorAll('.ag-header-cell-text');
      agHeaderElements.forEach((element: HTMLElement) => {
        this.renderer.setStyle(element, 'color', this.constentStyleData.textColor);
        this.renderer.setStyle(element, 'font-family', this.constentStyleData.fontsFamily);
      });

      const data = document.getElementById('agGrid') as HTMLElement
      data?.style?.setProperty('--ag-data-color',this.constentStyleData.textColor)
      data?.style?.setProperty('font-family', this.constentStyleData.fontsFamily);
    }
    if(this.constentStyleData.accentColor || this.constentStyleData.fontsFamily) {
      // Loop through the elements and set styles
      const agHeaderElements = this.el.nativeElement.querySelectorAll('.ag-header');
      agHeaderElements.forEach((element: HTMLElement) => {
        this.renderer.setStyle(element, 'background-color', this.constentStyleData.accentColor);
        this.renderer.setStyle(element, 'font-family', this.constentStyleData.fontsFamily);
      });
    }
  }

  appTheme() {
    this.consentService.appTheme.subscribe((res)=>{
      this.constentStyleData = res
    })
  }

  onRowClicked(event) {
    console.log("event123", event.event.target.className)
    if(this.type === 'consent') {
      if (event.event.target.className !== 'material-icons-outlined') {
        if (this.router.url.includes('fiu')) {
          this.router.navigateByUrl('fiu/consents/' + `${event.data.consent_request_id}`);
        } else {
          this.router.navigateByUrl('fip/consents/' + `${event.data.consentId}`);
        }
      }
    }else if(this.type === 'product') {
      if(event.event.target.className !== 'material-icons-outlined') {
        this.router.navigate(["/fiu/product/addProduct"], { queryParams: { product_id: event.data.product_id } });
        }
    }else if(this.type === 'fipLinkAccounts') {
      this.router.navigateByUrl('fip/linked-account/' + `${event.data.RefNumber}`);
    }else if(this.type === 'aggregator') {
      console.log("this.type", this.type)
      if (!event.event.target.className.includes('mdc-checkbox') && event.event.target.ariaColIndex !== '4') {
        if (this.router.url.includes('fiu')) { 
          this.router.navigateByUrl('fiu/aggregators/' + `${event.data.aggregator_id}`);
        }else {
          this.router.navigateByUrl('fip/aggregators/' + `${event.data.aggregator_id}`);
        }
      }
    }
  }
}
