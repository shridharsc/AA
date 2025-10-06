import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { FipService } from 'src/app/service/FIP/fip.service';
import { ConsentService } from 'src/app/service/consent.service';
import { DeviceDetectorService } from 'ngx-device-detector';
import { getAccountsByIdResult } from 'src/app/core/common/common.interface';

@Component({
  selector: 'app-link-accounts-view-details',
  templateUrl: './link-accounts-view-details.component.html',
  styleUrls: ['./link-accounts-view-details.component.scss']
})
export class LinkAccountsViewDetailsComponent implements OnInit {
  linkAccountDetails;
  username
  firstletter
  userId:string;
  constentStyleData;
  getfiTypes =[];
  selectedImageURL: string;
  isDesktopDevice: boolean = false;
  isMobile: boolean = false;
  isTablet: boolean = false;
  selectedIndex = 0;
  constructor(
    private router: Router,
    private consentService: ConsentService,
    private fipService: FipService,
    private route: ActivatedRoute,
    private snackbar: MatSnackBar,
    private deviceService: DeviceDetectorService
  ) {
    
  }
  ngOnInit(): void {
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    this.route.params.subscribe(
      (params) => {
        console.log("params.get('id')", params['id']);
        this.userId = params['id']
      });
    
      this.fipService.getAccountsById(this.userId).subscribe((res: getAccountsByIdResult) => {

        console.log("Response:", res);
        this.linkAccountDetails = res?.result?.data;
        console.log("this.linkAccountDe:", this.linkAccountDetails);
        this.username = this.linkAccountDetails.customerId ? this.linkAccountDetails.customerId : '-';
        this.firstletter = this.username.charAt(0).toUpperCase();

        this.getfiTypes = localStorage.getItem('fiTypes') ? JSON.parse(localStorage.getItem('fiTypes')) : '';
        const selectedObject = this.getfiTypes.find(item => item.value === this.linkAccountDetails.fiType);
        if (selectedObject) {
          console.log("selectedObject---------",selectedObject);
            this.selectedImageURL = selectedObject.image_url;
          }
      }, (error) => {
        // console.log(error);
        // this.spinner.hide();
        this.snackbar.open(error.errorMessage.errorMessage, 'Dismiss', {
          duration: 5000
        });
      });
    
  }

  closeModel() {
      this.router.navigateByUrl('fip/linked-account')
  }

}
