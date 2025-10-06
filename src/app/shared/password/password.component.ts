import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup,Validators } from '@angular/forms';
import { DeviceDetectorService } from 'ngx-device-detector';
import { DataSharingService } from 'src/app/service/data-sharing.service';
import { GetTokenDataService } from 'src/app/service/get-token-data.service';

@Component({
  selector: 'app-password',
  templateUrl: './password.component.html',
  styleUrls: ['./password.component.scss']
})
export class PasswordComponent implements OnInit {
  form: FormGroup;
  passwordHide: boolean = true;
  confirmPasswordHide: boolean = true;
  isDesktopDevice: boolean = false;
  isMobile: boolean = false;
  isTablet: boolean = false;
  isPortrait: boolean = false;
  email;
  userRealName;
  firstletter;
  profileName;
  tokenData;
  portrait: import("ngx-device-detector").DeviceInfo;
  constructor(private fb:FormBuilder,
    private deviceService: DeviceDetectorService,
    private dataService: DataSharingService,
    private tokenService : GetTokenDataService

    ) { }

  ngOnInit(): void {
    this.tokenData = this.tokenService.getTokenData();
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    this.portrait = this.deviceService.getDeviceInfo()
    console.log("this.portrait",this.portrait);
    if(this.portrait) {
    if(this.portrait.orientation === 'portrait' && this.portrait.deviceType === "tablet") {
    this.isPortrait = true;
    }
    }
    this.form = this.fb.group({ 
      cpassword:['', [ Validators.required ]],
      npassword:['', [ Validators.required ]],
      fpassword:['', [ Validators.required ]]
    });
    // this.email = localStorage.getItem('username') ? localStorage.getItem('username') : '-';<---
    this.email = this.tokenData?.username ? this.tokenData?.username : '-';


    this.userRealName = localStorage.getItem('userRealm') ? JSON.parse(localStorage.getItem('userRealm')).name : '-';
    // this.dataService.showHeader(true,localStorage.getItem('username')) //<---
    this.dataService.showHeader(true,this.tokenData?.username);

    this.profileName = localStorage.getItem('profile') ? JSON.parse(localStorage.getItem('profile')) : ''
    this.firstletter = this.profileName.firstName.charAt(0).toUpperCase();
  }

  togglePasswordVisibility() {
    this.passwordHide = !this.passwordHide;
  }

  toggleConfirmPasswordVisibility() {
    this.confirmPasswordHide = !this.confirmPasswordHide;
  }

  submit() {
    console.log("this.form",this.form)
  }
}
