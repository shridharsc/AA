import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ConsentService } from 'src/app/service/consent.service';
import { saveAs } from 'file-saver';
import { HttpClient } from '@angular/common/http';
import { checkPermission } from "src/app/middleware/permission";

@Component({
  selector: 'app-fi-action-button',
  templateUrl: './fi-action-button.component.html',
  styleUrls: ['./fi-action-button.component.scss']
})
export class FiActionButtonComponent implements OnInit {
  params;
  toggle:boolean = false;
  rowData;
  data;
  isLoadingResults:boolean = false;
  isDownloadCSVRedy : boolean = false;
  constructor( private snackbar: MatSnackBar,
    private consentService: ConsentService,
    private http: HttpClient) { }

  ngOnInit(): void {
  }

  agInit(params): void {
    this.params = params;
    this.rowData = params.data; // Assign the row data to the variable
  }

  downloadCSV(csvString: string, fileName: string) {
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8' });
    saveAs(blob, fileName);
  }

  downloadPDF(pdfString: ArrayBuffer, fileName: string) {
    const uint8Array = new Uint8Array(pdfString);
    const blob = new Blob([uint8Array], { type: 'application/pdf' });
    saveAs(blob, fileName);
  }

  downloadPdfFI(session_id) {
    this.params.context(true);
    const body = {
      "fetchType":"onetime"
    }
    this.consentService.downloadPdfFI(session_id,body).subscribe((res) => {
      if (!res.error) {
        console.log("Download data:", res.result.data);
        this.params.context(false);
        this.downloadPDF(res.result.data.data, `${session_id}_fiData.pdf`);
      } else {
        this.snackbar.open(res.message, 'Dismiss', {
          duration: 5000
        });
        this.params.context(false);
      }
      this.isLoadingResults = false;
    }, (error) => {
      this.params.context(false);
      this.snackbar.open(error.errorMessage.errorMessage, 'Dismiss', {
        duration: 5000
      });
    });
  }

  requestExcelFI(session_id) {
    this.consentService.requestExcelFI(session_id).subscribe(res => {
      console.log("requestExcelFI --->",res);
      
     if(res.message === 'Acknowledged'){

      this.snackbar.open('Download will be available shortly.', 'Dismiss', {
        duration: 5000
      });
     }
    }, (error) => {
      this.params.context(false);
      this.snackbar.open(error.errorMessage.errorMessage, 'Dismiss', {
        duration: 5000
      });
    });
  }

  downloadExcelFI(session_id) {
    this.params.context(true);

    this.consentService.downloadExcelFI(session_id).subscribe(res => {
      this.params.context(false);
      console.log("res--->",res)
      const url = res.result.data;
      const a = document.createElement('a');
      a.href = url;
      a.download = `${session_id}_BSA_Report.xlsx`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }, (error) => {
      this.params.context(false);
      this.snackbar.open(error.errorMessage.errorMessage, 'Dismiss', {
        duration: 5000
      });
    });
  }

  checkPermission(permission: string): boolean {
    return checkPermission(permission);
  }

  downloadPdfExistingFI(session_id,dataType){
    this.params.context(true);
    const body = {
      "fetchType":"periodic",
      "dataType":dataType
    }
    this.consentService.downloadPdfFI(session_id,body).subscribe((res) => {
      if (!res.error) {
        console.log("Download data:", res.result.data);
        this.params.context(false);
        this.downloadPDF(res.result.data.data, `${session_id}_fiData.pdf`);
      } else {
        this.snackbar.open(res.message, 'Dismiss', {
          duration: 5000
        });
        this.params.context(false);
      }
      this.isLoadingResults = false;
    }, (error) => {
      this.params.context(false);
      this.snackbar.open(error.errorMessage.errorMessage, 'Dismiss', {
        duration: 5000
      });
    });
  }
}
