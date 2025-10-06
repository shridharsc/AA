import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ConsentService } from 'src/app/service/consent.service';
import { GetTokenDataService } from 'src/app/service/get-token-data.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-raise-consent-modal',
  templateUrl: './raise-consent-modal.component.html',
  styleUrls: ['./raise-consent-modal.component.scss']
})
export class RaiseConsentModalComponent implements OnInit {
  productform: FormGroup;
  productList;
  product = new FormControl;
  tokenData ;
  authURL: string = environment.authServerUrl;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  constructor(private fb:FormBuilder,private service: ConsentService,private snackbar: MatSnackBar, private tokenService : GetTokenDataService ,private dialogRef: MatDialogRef<any>, ) {}
  ngOnInit(): void {
    this.productform = this.fb.group({
      product: ['',Validators.required]
    })
    this.service.getAllProductDetails().subscribe((response) => {
      console.log("response",response)
      if (response) {
        this.productList = response.result.data.filter(item => item.status === 'ACTIVE');
      }
    }, (error) => {
      console.error("Error while fetching all product.", error);
      this.snackbar.open(error.errorMessage.errorMessage, 'Dismiss', {
        duration: 5000
      });
    })
    this.tokenData = this.tokenService.getTokenData();
  }
  // onSubmit(product) {
  //   console.log("product",product)
  // }

  onSelectChange(event) {
    console.log("--->event",event)

    if(event.value.product_id){
      window.open(`/consent-generation?productId=${event.value.product_id}`, "_self");
    }else{
      window.open(`/consent`, "_self");
    }

    // const group = localStorage.getItem('user_groups') ? JSON.parse(localStorage.getItem('user_groups'))[0] : ''
    //   const body = {
    //     "successRedirectURL": environment.redirectUrl+'fiu/consents',
    //     "failureRedirectURL":"",
    //     "group": group
    //   }
    //   console.log("event.value.product_id",event.value.product_id)
    //   this.service.postGenerateSession(event.value.product_id,body).subscribe((res)=>{
    //     console.log("res------->",res)
    //     if(res) {
    //       this.dialogRef.close('closed');
    //       window.open(res?.data?.redirectURL, "_self");
    //     }
    //   }, (error: any) => {
    //     console.error("Error while generating session.", error);
    //     this.dialogRef.close('closed');
    //     // this.snackbar.open('Consent link generation failed', 'Dismiss', {
    //     //   duration: 5000
    //     // });
    //     this.snackbar.open(error.errorMessage.errorMessage, 'Dismiss', {
    //       duration: 5000
    //     });
    //   })
  }

}
