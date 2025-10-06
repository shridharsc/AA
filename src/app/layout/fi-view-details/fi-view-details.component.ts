import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { DeviceDetectorService } from 'ngx-device-detector';
import { FipService } from 'src/app/service/FIP/fip.service';
import { ConsentService } from 'src/app/service/consent.service';

@Component({
  selector: 'app-fi-view-details',
  templateUrl: './fi-view-details.component.html',
  styleUrls: ['./fi-view-details.component.scss']
})
export class FiViewDetailsComponent implements OnInit{
  consentData;
  //  {
  //   "txnid": "b518680a-731f-45bb-835f-794844d6b30d",
  //   "FIDataRange": {
  //     "from": "2023-06-01T00:00:00.000Z",
  //     "to": "2023-12-22T00:00:00.000Z"
  //   },
  //   "Consent": {
  //     "id": "90471686-3b8a-4386-8861-20c9e8573fd1",
  //     "digitalSignature": "JlUzdw50_95rLJFFyFu2diY94Dmt964HlCZbMD8qraMzrYsexPQM26-0SDdUbVrGx6h9qOsgj0jJ_uHJJKS20gSzdhcy1Tcww8t2Jws8PuZct0va1XDJTEQnv9GDe_6h8ml8mZPAxEMfD8pRQDbMPLdV7MBGAMYxgvDkbYtWwsTXBWVgHTw8c43243cwCItWTyMIbdrDKT7zH_rmIsv5g1ojd1Ksok2z68kNwdRkujZYqAM14YmL6XtsrWnGdKCq31B0jLftyhU0K7MX4EWJ_kHFCHtoo8fQrIuzG6PApSjSsPhHkeadp2YhS_LOe-EShY-Dyu2gOYdzFss4l3S-Dw"
  //   },
  //   "timestamp": "2024-01-18T05:50:55.083Z",
  //   "ver": "1.1.3",
  //   "sessionId": "dbaa6e62-a5cf-41d3-bd85-41722fcab791",
  //   "consentId": "90471686-3b8a-4386-8861-20c9e8573fd1",
  //   "consentHandle": null,
  //   "FIRequest_id": "0919d6f6-dc97-4904-9736-3c5126f1ec73",
  //   "aggregator_id": "onemoney-aa",
  //   "customer_id": "9930187167@onemoney",
  //   "FIStatus": "READY",
  //   "sessionStatus": "COMPLETED",
  //   "FIStatusResponse": [
  //     {
  //       "fipID": "finsharebank",
  //       "Accounts": [
  //         {
  //           "linkRefNumber": "c0bc8a6a-7b64-4f4c-bf5f-e6104ab68438",
  //           "FIStatus": "READY",
  //           "description": "description"
  //         }
  //       ]
  //     }
  //   ],
  //   "realm": "vdcap"
  // };
  username
  firstletter
  fiRequestId;
  constentStyleData;
  getfiTypes =[];
  selectedImageURL;
  isDesktopDevice: boolean = false;
  isMobile: boolean = false;
  isTablet: boolean = false;
  portrait;
  isPortrait: boolean = false;
  constructor(
    private router: Router,
    private consentService: ConsentService,
    private fipService: FipService,
    private route: ActivatedRoute,
    private snackbar: MatSnackBar,
    private deviceService: DeviceDetectorService
  ) { }

  ngOnInit(): void {
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    this.portrait = this.deviceService.getDeviceInfo();
    if(this.portrait) {
      if(this.portrait.orientation === 'portrait') {
        this.isPortrait = true;
      }
    }
    this.route.params.subscribe(
      (params) => {
        console.log("params.get('id')", params['id']);
        this.fiRequestId = params['id']
      });


    if(this.router.url.includes('fiu')) {
    this.consentService.getIfRequestById(this.fiRequestId).subscribe((consentRes) => {

      console.log("Response:", consentRes.result.data);
      this.consentData = consentRes.result.data;
      console.log("this.consentData:", this.consentData);
      this.username = this.consentData.customer_id ? this.consentData.customer_id : '-';
      this.firstletter = this.username.charAt(0).toUpperCase();
    }, (error) => {
      // console.log(error);
      // this.spinner.hide();
      // this.snackbar.open(error.message, 'Dismiss', {
      //   duration: 5000
      // });
      this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
        duration: 5000
      });
    });
    }else {
    this.fipService.getFipConsentRequestById(this.fiRequestId).subscribe((consentRes) => {

      console.log("Response:", consentRes.result.data);
      this.consentData = consentRes.result.data;
      console.log("this.consentData:", this.consentData);
      this.username = this.consentData.customer_id ? this.consentData.customer_id : '-';
      this.firstletter = this.username.charAt(0).toUpperCase();

      // this.getfiTypes = localStorage.getItem('fiTypes') ? JSON.parse(localStorage.getItem('fiTypes')) : '';
      //   const selectedObject = this.getfiTypes.find(item => item.value === this.consentData.fiTypes[0]);
      //   if (selectedObject) {
      //     console.log("selectedObject---------",selectedObject);
      //       this.selectedImageURL = selectedObject.image_url;
      //     }
      
    }, (error) => {
      // console.log(error);
      // this.spinner.hide();
      // this.snackbar.open(error.message, 'Dismiss', {
      //   duration: 5000
      // });
      this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
        duration: 5000
      });
    });
    }
    // this.appTheme()
  }

  closeModel() {
    if(this.router.url.includes('fiu')) { 
      this.router.navigateByUrl('fiu/requests')
    }else {
      this.router.navigateByUrl('fip/requests')
    }
  }

  // appTheme() {
  //   this.consentService.appTheme.subscribe((res)=>{
  //     this.constentStyleData = res
  //   })
  // } UNUSED CODE
}

