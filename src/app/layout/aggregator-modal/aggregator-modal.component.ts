import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { DeviceDetectorService } from 'ngx-device-detector';
import { ConsentService } from 'src/app/service/consent.service';
import { checkPermission } from "src/app/middleware/permission";

@Component({
  selector: 'app-aggregator-modal',
  templateUrl: './aggregator-modal.component.html',
  styleUrls: ['./aggregator-modal.component.scss']
})
export class AggregatorModalComponent implements OnInit{
  constentStyleData;
  aggregatorDetails;
  aggregatorId;
  isDesktopDevice: boolean;
  isMobile:boolean;
  isTablet:boolean;
  isEdit:boolean = false;
  AAForm;
  clientId;
  clientSecret;
  constructor(private router: Router,private consentService : ConsentService,private route: ActivatedRoute,private snackbar: MatSnackBar,private deviceService: DeviceDetectorService,private fb:FormBuilder) {}
  ngOnInit(): void {
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    this.route.params.subscribe(
      (params) => {
        console.log("params.get('id')", params['id']);
        this.aggregatorId = params['id']
      });
    this.viewAggregator();
    // this.appTheme();
    this.AAForm = this.fb.group({
      clientId:'',
      clientSecret:''
    })
  }
  closeModel() {
    this.router.navigateByUrl('fiu/aggregators')
  }

  // appTheme() {
  //   this.consentService.appTheme.subscribe((res)=>{
  //     this.constentStyleData = res
  //   })
  // } //UNUSED CODE

  editAggregator() {
    this.isEdit = !this.isEdit;
  }

  viewAggregator() {
    this.consentService.getAggregator(this.aggregatorId).subscribe((res)=>{
      this.aggregatorDetails = res.result.data;
      this.AAForm.get('clientId').setValue(this.aggregatorDetails.client_id)
      this.AAForm.get('clientSecret').setValue(this.aggregatorDetails.client_secret)
      this.clientId = this.hideCharacters(this.aggregatorDetails.client_id, this.aggregatorDetails.client_id.length - 10);
      this.clientSecret = this.hideCharacters(this.aggregatorDetails.client_secret, this.aggregatorDetails.client_secret.length - 10);
      console.log("this.AAForm---",this.AAForm)
      // this.snackbar.open(res.message, 'Dismiss', {
      //   duration: 5000
      // });
    },(err)=>{
      this.snackbar.open(err.errorMessage, 'Dismiss', {
        duration: 5000
      });
    })
  }

  hideCharacters(input: string, numToShow: number): string {
    const maskLength = input.length - numToShow;
    const maskedPart = 'X'.repeat(maskLength);
    return maskedPart + input.slice(-numToShow);
  }

  updateAggregatorData(aggregator) {
      const payload = {
        "client_id": this.AAForm.get('clientId').value,
        "client_secret": this.AAForm.get('clientSecret').value,
      }
      this.consentService.updateAggregator(aggregator.aggregator_id,payload).subscribe((res)=>{
        console.log("res",res)
        this.viewAggregator();
        this.isEdit = false;
        this.snackbar.open(res.message, 'Dismiss', {
          duration: 5000
        });
      },
      (error)=>{
        console.log("error",error)
        this.snackbar.open(error.errorMessage.errorMessage, 'Dismiss', {
          duration: 5000
        });
      })
  }
  cancel() {
    this.isEdit = !this.isEdit;
  }

  checkPermission(permission: string): boolean {
    // console.log("Permission in landscape:",checkPermission(permission));
    return checkPermission(permission);
  }
}
