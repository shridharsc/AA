import { TitleCasePipe } from '@angular/common';
import { Component, ViewChild } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef } from 'ag-grid-community';
import { DeviceDetectorService } from 'ngx-device-detector';
import { ConsentService } from 'src/app/service/consent.service';

@Component({
  selector: 'app-analytical-report',
  templateUrl: './analytical-report.component.html',
  styleUrls: ['./analytical-report.component.scss']
})
export class AnalyticalReportComponent {
  @ViewChild('agGrid') agGrid: AgGridAngular;
  type = 'analyticalReport';
  apiUrl=''
  columnDefs: ColDef[];
  isDesktopDevice: boolean = false;
  isMobile: boolean = false;
  isTablet: boolean = false;
  filterParam = {
    suppressAndOrCondition: true, 
  };
  tableHeight = 50;
  isOpenNavbar:boolean = false;
  rowData=[];
  constructor(
    private deviceService: DeviceDetectorService,
    private consentService: ConsentService,
    private snackbar: MatSnackBar,
    private titlecasePipe: TitleCasePipe,
    ){}
  ngOnInit(): void {
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();

    this.columnDefs = [
      { headerName : 'Consent Handle' , field: 'consentHandle' ,filter: 'agTextColumnFilter',filterParams: this.filterParam},
      { headerName: 'Customer ID', field: 'customer_id', filter: 'agTextColumnFilter', filterParams: this.filterParam, cellRenderer: this.customerId.bind(this) },
      { headerName: 'Customer Reference', field: 'customer_ref', filter: 'agTextColumnFilter', filterParams: this.filterParam ,cellRenderer: this.allAnalyticalReportStatus.bind(this)},
      { headerName: 'Last Updated Date', field: 'timestamp', filter: 'agTextColumnFilter', filterParams: this.filterParam },
      // { headerName: 'Status', field: 'status', width: 110, },
      {
        headerName: 'comparison status',
        field: 'comparison_status',
        cellRenderer: this.allAnalyticalReportStatus.bind(this),
        cellClassRules: {
            'activeStatus': params => params.value === 'Surplus',
            'paused' : params => params.value === 'Adequate',
            'failed ': params => params.value === 'Deficit',
        },
        filter: 'agTextColumnFilter',filterParams: this.filterParam
      },
      // { headerName: 'Last 6 Months Status', field: 'last_6_months_status', width: 110, },
      // { headerName: 'Action', field: 'action', width: 110, },

    ]

      
  this.consentService.branding.subscribe((res)=>{ 
    console.log("res---->",res)
    if(res === 'open') {
      this.isOpenNavbar = true;
    }else {
      this.isOpenNavbar = false;
    }
  })
  }

  allAnalyticalReportStatus(param) {
    console.log("PARAM 69:", param);
    console.log("PARAM 69 Data:", param.value);
    
    if(param.value) {
      const type = this.titlecasePipe.transform(param.value.toString())
      return `${type}`
    }else {
      return '-';
    }
}
customerId(param) {
  const username = param.value ? param.value : '-';
  const firstletter = username.charAt(0).toUpperCase();
  return `<span class="displayCustomerId">${firstletter}</span>${param.value}`
}

}
