import { TitleCasePipe } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit, ViewChild } from '@angular/core';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef } from 'ag-grid-community';
import { environment } from 'src/environments/environment';
// import { LicenseManager } from 'ag-grid-enterprise'
import * as moment from 'moment';
import { FipService } from 'src/app/service/FIP/fip.service';
import { AggregatorActionButtonComponent } from 'src/app/shared/aggregator-action-button/aggregator-action-button.component';
import { activeAggregators, aggregators } from 'src/app/api-endpoints/api-endpoints';

// LicenseManager.setLicenseKey("[TRIAL]_this_AG_Grid_Enterprise_key_( AG-043903 )_is_granted_for_evaluation_only___Use_in_production_is_not_permitted___Please_report_misuse_to_( legal@ag-grid.com )___For_help_with_purchasing_a_production_key_please_contact_( info@ag-grid.com )___All_Front-End_JavaScript_developers_working_on_the_application_would_need_to_be_licensed___This_key_will_deactivate_on_( 30 September 2023 )____[v2]_MTY5NjAyODQwMDAwMA==4a43d539f6521489ef3e796e6a5d1d09")


@Component({
  selector: 'app-fip-account-aggregator',
  templateUrl: './fip-account-aggregator.component.html',
  styleUrls: ['./fip-account-aggregator.component.scss']
})
export class FipAccountAggregatorComponent implements OnInit{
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
  constentStyleData;

  @ViewChild('agGrid') agGrid: AgGridAngular; // Add this line to get a reference to the Ag-Grid
  components: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    [p: string]: any;
  } = {
      medalRenderer: AggregatorActionButtonComponent,
    };
  columnDefs: ColDef[] = [
    { headerName: 'Aggregator Name', field: 'aggregator_id', filter: 'agTextColumnFilter', filterParams: this.filterParam},
    { headerName: 'Aggregator Handle', field: 'handle'},
    { headerName: 'Api Url', field: 'base_url'},
    {
      headerName: 'Status', field: 'status', cellRenderer: this.allConsentStatus.bind(this),
      cellClassRules: {
        'pending': params => params.value === 'BLOCKED',
        'activeStatus': params => params.value === 'ACTIVE',
      }, filter: 'agTextColumnFilter', filterParams: this.filterParam
    },
    {
      headerName: 'Action', field: 'Action',
      cellRenderer: AggregatorActionButtonComponent,
      cellRendererParams: {
        context: this.handleActionButtonClick.bind(this),
      },
    }
  ];
  constructor(
    private titlecasePipe: TitleCasePipe,
    private http: HttpClient,
    private fipService:FipService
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
    this.constentStyleData = window.localStorage.getItem('theme') ? JSON.parse(window.localStorage.getItem('theme')) : '';

  }

  allConsentStatus(param) {
   
    if(param && param?.value){
      const type = this.titlecasePipe.transform(param?.value.toString())
      return `<span>${type}</span>`
    }else {
      return `<span></span>`
    }
   
  }

  dateValueFormatter(params) {
    // Apply the DatePipe for date formatting    
    const date = params?.value?.split('T')[0];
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
          const headers = new HttpHeaders({
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
            'permissions': `['home:read','home:create']`
          });
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          this.http.get<any[]>(`${environment.apiSixUrl}${activeAggregators}`, { headers }) //CHNAGE FOR VERSION '/api/fiu/v1/aggregators'
          // this.http.get<any[]>(`${environment.authServerUrl}/api/resource-server/home?targetPath=${aggregators}`, { headers }) //CHNAGE FOR VERSION '/api/fiu/v1/aggregators' //REMOVEAUTH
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
    return dataSource;
  }

  handleActionButtonClick(env) {
    this.onGridReady(env);
  }

  consentId(param) {
    const username = param.value ? param.value : '-';
    const firstletter = username.charAt(0).toUpperCase();
    return `<span class="displayCustomerId">${firstletter}</span>${param.value}`
  }

  allAccountType(params) {
    const details = params.value.map(item => item.accType).join(', ');
    return details;
  }
}
