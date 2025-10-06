import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { ColDef, IDatasource, IGetRowsParams } from 'ag-grid-community';
import { DeviceDetectorService } from 'ngx-device-detector';
import { configuration } from 'src/app/api-endpoints/api-endpoints';
import { ConfirmModalComponent } from 'src/app/models/confirm-modal/confirm-modal.component';
import { ConsentService } from 'src/app/service/consent.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-appearance',
  templateUrl: './appearance.component.html',
  styleUrls: ['./appearance.component.scss']
})
export class AppearanceComponent  implements OnInit{
  isDesktopDevice: boolean = false;
  isMobile: boolean = false;
  isTablet: boolean = false;
  isLoggedin: boolean = false;

  rowData = [ ];
  filterParam = {
    suppressAndOrCondition: true, // Hide 'and'/'or' dropdown
  }
  // Column Definitions: Defines the columns to be displayed.
  colDefs: ColDef[] = [
    { headerName: 'Group Name', field: 'group', filter: 'agTextColumnFilter', filterParams: this.filterParam,checkboxSelection: true},
  ];
  defaultColDef = {
    sortable: true,
    
    flex: 1,
    minWidth: 170,
    resizable: true
  };
  gridOptions: object = {};
  param;
  isLoadingResults:boolean = true;
  data;
  rowHeight = 60;
  selectedRow = [];
  resultsLength;
  currentPage = 1;
  totalPages = 1;
  enterpriseUser = environment.enterpriseUser
  gridApi;
  dataSource: IDatasource;
  default_page_size : number = environment.default_page_size;
  apiSixUrl : string = environment.apiSixUrl;
  commonURL : string = environment.commonUrl;
  constructor(    
    private deviceService: DeviceDetectorService,
    private router: Router,
    private consentService: ConsentService,
    private snackbar: MatSnackBar,
    private dialog:MatDialog,
    private http: HttpClient
    )
    {
      this.gridOptions = {
      cacheBlockSize: environment.default_page_size,
      suppressHorizontalScroll: true,
      enableRangeSelection: true,
      enableCharts: true,
      animateRows: true,

      pagination: true,
      rowModelType: 'infinite',
      paginationPageSize: 20
    }} 
    ngOnInit(): void {
      this.isDesktopDevice = this.deviceService.isDesktop();
      this.isMobile = this.deviceService.isMobile();
      this.isTablet = this.deviceService.isTablet();
    }

    onGridReady(params) {
      this.param = params;
      this.param.api.showLoadingOverlay();
      // this.consentService.getApperanceList().subscribe((res) => {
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
      params.api.setDatasource(this.getAppearance());
    }

    onRowClicked(env) {
      this.router.navigate(['/fiu/branding'], { queryParams: { group: env.data.group }});
    }

    addAppearance() {
      this.router.navigate(['/fiu/branding']);
    }

    onSelectionChanged(event) {
      this.selectedRow = []
      this.selectedRow = event.api.getSelectedRows();
    }

    deleteGroup() {
      const dialogRef = this.dialog.open(ConfirmModalComponent, {
        width: '700px',
        data: {
          userDetails: this.selectedRow,
          type:'appearance',
          message:"Are you sure you want to permanently delete the appearance group?"
        }
      });
  
      dialogRef.afterClosed().subscribe((result) => {
        if (result === 'closed') {
          this.ngOnInit();
        }
        this.param.api.deselectAll();
        this.onGridReady(this.param);
      });
    }

    getAppearance() {
       const dataSource = {
            getRows: (params: IGetRowsParams) => {
            
                console.log('Getting datasource rows, start: ' + params.startRow + ', end: ' + params.endRow);
                console.log('params',params.filterModel)
                const filterParams = Object.entries(params.filterModel as { [key: string]: { filter: string , dateFrom: string} })
                .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value.filter ? value.filter : value.dateFrom)}`)
                .join('&');
      
                let url;
                if(!filterParams) {
                  url = `${this.apiSixUrl}${this.commonURL}${configuration}?page=${params.endRow / this.default_page_size}`
                }else if(filterParams) {
                  url = `${this.apiSixUrl}${this.commonURL}${configuration}?page=${params.endRow / this.default_page_size}&${filterParams}`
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
