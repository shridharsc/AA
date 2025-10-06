import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { ConsentService } from 'src/app/service/consent.service';
import { checkPermission } from "src/app/middleware/permission";

@Component({
  selector: 'app-action-button',
  templateUrl: './consent-action-button.component.html',
  styleUrls: ['./consent-action-button.component.scss']
})
export class ConsentActionButtonComponent implements OnInit {
  params;
  toggle:boolean = false;
  rowData;
  data;
  fiu = false;
  constructor(private router:Router,  private snackbar: MatSnackBar,
    private consentService: ConsentService,) { }

  ngOnInit(): void {
    // console.log("actionbutton----")
    if(this.router.url.includes('fiu')) {
      this.fiu = true;
    }
  }

  agInit(params): void {
    console.log("params----123",params)
    this.params = params;
    this.rowData = params.data; // Assign the row data to the variable
  }

  // menuToggle() {
  //   this.toggle = !this.toggle
  // }

  viewConsent(consent) {
    if(this.router.url.includes('fiu')) {
      this.router.navigateByUrl('fiu/consents/' + `${consent.consent_request_id}`);
    }else {
      this.router.navigateByUrl('fip/consents/' + `${consent.consentId}`);
    }
  }

  raiseFIrequest(consentHandle) {
    //API Call
   this.consentService.raiseFIrequest(consentHandle).subscribe(() => {
      this.snackbar.open("Financial information has been created successfully.", 'Dismiss', {
        duration: 5000
      });
      
    }, (error) => {
      console.error(error);
      this.snackbar.open(error.errorMessage.errorMessage, 'Dismiss', {
        duration: 5000
      });
    });
  }

  checkStatus(consentHandle) {
    this.consentService.checkConsentStatus(consentHandle).subscribe(() => {
    }, (error) => {
      console.error(error);
      this.snackbar.open(error.errorMessage.errorMessage, 'Dismiss', {
        duration: 5000
      });
    });
  }

  // stopLoading(consentId) {
  //   this.data.filter(x => x.consent_id === consentId).map(x => x.isLoading = false);
  // }

  checkPermission(permission: string): boolean {
    return checkPermission(permission);
  }
}
