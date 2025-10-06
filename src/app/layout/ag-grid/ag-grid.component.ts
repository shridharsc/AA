import { Component, ViewChild } from '@angular/core';
import { ColDef, IGetRowsParams } from 'ag-grid-community';
import moment from 'moment';
import { ConsentService } from 'src/app/service/consent.service';
import { ConsentActionButtonComponent } from '../../shared/consent-action-button/consent-action-button.component';
import { AgGridAngular } from 'ag-grid-angular';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-ag-grid',
  templateUrl: './ag-grid.component.html',
  styleUrls: ['./ag-grid.component.scss']
})
export class AgGridComponent {
 
  columnDefs: ColDef[] = [
    { headerName:'Customer ID', field: 'customer_id' },
    { headerName:'Consent Start Date', field: 'consentStart',valueFormatter: this.dateValueFormatter.bind(this) },
    {  headerName:'Consent Expiry Date',field: 'consentExpiry',valueFormatter: this.dateValueFormatter.bind(this)},
    {  headerName:'Consent Type',field: 'consentTypes' },
    {  headerName:'FI Type',field: 'fiTypes' },
    {  headerName:'Status',field: 'consentStatus',cellRenderer: this.consentStatus.bind(this),
      cellClassRules: {
      'pending': params => params.value === 'PENDING',
      'ready': params => params.value === 'ACTIVE' || params.value === 'READY',
      'expired': params => params.value === 'EXPIRED',
      'paused': params => params.value === 'PAUSED',
      'failed': params => params.value === 'FAILED',
      'revoked': params => params.value === 'REVOKED',
       }},
    {  headerName:'Action',field: 'Action',width: 110, 
    cellRenderer: ConsentActionButtonComponent}
];
@ViewChild('agGrid') agGrid: AgGridAngular; // Add this line to get a reference to the Ag-Grid

components: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    [p: string]: any;
  } = {
    medalRenderer: ConsentActionButtonComponent,
  };

rowData = [];
defaultColDef = {
  sortable: true,
  filter: true
};
gridOptions:object = {}
info;

constructor(private consentService: ConsentService,private http:HttpClient) {
  this.gridOptions = {
    cacheBlockSize: environment.default_page_size,
    rowModelType: 'infinite',
    suppressHorizontalScroll: true
  }
}

  // ngOnInit() {
    // this.consentService.getAllConsents(1).subscribe((consentRes: any) => {

    //   this.rowData = consentRes.result.data;
    //   // console.log("Response:", this.data);

    // }, (error: any) => {
    //   console.log(error);
    //   // this.spinner.hide();
    //   // this.isLoadingResults = false;
    //   // this.snackbar.open(error.message, 'Dismiss', {
    //   //   duration: 5000
    //   // });
    // });
  // }

  dateValueFormatter(params) {
    // Apply the DatePipe for date formatting
    return moment(params.value).format('MMM d, yyyy');
  }

  onFirstDataRendered() {
    this.agGrid.api.sizeColumnsToFit();
  }

  consentStatus(param) {
    return `<span>${param.value}</span>`
  }

  onGridReady(params) {
    console.log("Grid ready:",params);
    // params.api.setDomLayout('normal');
    params.api.sizeColumnsToFit();
    params.api.setDatasource(this.getDataSource());
  }

  private getDataSource() {
    const dataSource = {
      getRows: (params: IGetRowsParams) => {
        this.info = 'Getting datasource rows, start: ' + params.startRow + ', end: ' + params.endRow;

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        this.http.get<any[]>(`http://localhost:3003/api/fiu/v1/consents?page=${params.endRow / environment.default_page_size}`)
          .subscribe(
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (data: any) => {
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
}
