import { Component } from '@angular/core';
import {  OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CustomKeycloakService } from 'src/app/core/services/custom-keycloak.service';
import { DataSharingService } from 'src/app/service/data-sharing.service';
import { DeviceDetectorService } from 'ngx-device-detector';
import { ConsentService } from 'src/app/service/consent.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { GetTokenDataService } from 'src/app/service/get-token-data.service';

@Component({
  selector: 'app-fiu-details',
  templateUrl: './fiu-details.component.html',
  styleUrls: ['./fiu-details.component.scss']
})
export class FiuDetailsComponent implements OnInit {
  constentStyleData;
  email: string;
  role;
  userRealName: string;
  displayRole;
  isLoggedin: boolean = false;
  isDesktopDevice: boolean = false;
  isMobile: boolean = false;
  isTablet: boolean = false;
  firstletter;
  form:FormGroup;
  portrait;
  isPortrait:boolean = false;
  profileName;
  tokenData ;
  constructor(private router: Router,
    private customKeycloakService: CustomKeycloakService,
    private consentService: ConsentService,
    private dataService : DataSharingService,
    private deviceService: DeviceDetectorService,
    private fb: FormBuilder,
    private tokenService : GetTokenDataService,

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
      firstName:['', [ Validators.required ]],
      lastName:[''],
      email:['', [ Validators.required ]]
    });
    // this.customKeycloakService.isLoggedIn().then((response: boolean) => {
    //   this.isLoggedin = true;
    //   console.log("Logged in response:", response);
    //   if (response) {
    //     this.email = localStorage.getItem('username') ? localStorage.getItem('username') : '-';

    //     this.role = localStorage.getItem('roles') ? localStorage.getItem('roles') : '-';
    //     console.log(" this.role ", this.role )
    //     this.displayRole = JSON.parse(this.role)[0];

    //     this.userRealName = localStorage.getItem('userRealm') ? JSON.parse(localStorage.getItem('userRealm')).name : '-';
    //   } else {
    //     localStorage.clear();
    //     this.router.navigate(['/auth/login']);
    //     // this.customKeycloakService.logout();
    //   }
    // }).catch((error) => {
    //   localStorage.clear();
    //   this.router.navigate(['/auth/login']);
    // })
    this.isLoggedin = true;
    // this.email = localStorage.getItem('username') ? localStorage.getItem('username') : '-';<---
    this.email = this.tokenData?.username ? this.tokenData?.username: '-';

    // this.role = localStorage.getItem('roles') ? localStorage.getItem('roles') : '-';
    this.role = this.tokenService.getRole() ? this.tokenService.getRole() : '-';

    console.log(" this.role fiu details ", this.role )
    this.displayRole = JSON.parse(this.role)[0];

    this.profileName = localStorage.getItem('profile') ? JSON.parse(localStorage.getItem('profile')) : ''
    // this.dataService.showHeader(true,localStorage.getItem('username')) //<---
    this.dataService.showHeader(true,this.tokenData?.username)
    console.log("this.details?.username--->",this.tokenData?.username);


    this.firstletter = this.profileName.firstName.charAt(0).toUpperCase();
    
    this.form.get('firstName').setValue(this.profileName.firstName);
    this.form.get('lastName').setValue(this.profileName.lastName);
    this.form.get('email').setValue(this.email);
  }

  submit() {
    console.log("this.form",this.form)
  }

  onView(){
    console.log("View button clicked");
  }
  onCertificate() {
    console.log("Certificate button clicked");
  }

}


