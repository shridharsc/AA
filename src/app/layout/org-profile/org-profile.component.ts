import { Component, OnInit } from '@angular/core';
import { DataSharingService } from 'src/app/service/data-sharing.service';
import { DeviceDetectorService } from 'ngx-device-detector';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ConfirmModalComponent } from 'src/app/models/confirm-modal/confirm-modal.component';
import { MatDialog } from '@angular/material/dialog';
import { GetTokenDataService } from 'src/app/service/get-token-data.service';
import { ConsentService } from 'src/app/service/consent.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-org-profile',
  templateUrl: './org-profile.component.html',
  styleUrls: ['./org-profile.component.scss']
})
export class OrgProfileComponent implements OnInit {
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
  organizationForm : FormGroup;
  portrait;
  isPortrait:boolean = false;
  profileName;
  tokenData;
  urlPattern: string = '^(https?://)?([\\da-z\\.-]+)\\.([a-z\\.]{2,6})([/\\w \\.-]*)*/?$';
  getRealmData;
  constructor(
   
    private dataService : DataSharingService,
    private deviceService: DeviceDetectorService,
    private fb: FormBuilder,
    private dialog: MatDialog,
    private tokenService : GetTokenDataService,
    private consentService: ConsentService,
    private snackbar : MatSnackBar,
    ) { }

  ngOnInit(): void {
    this.tokenData = this.tokenService.getTokenData()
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

    this.organizationForm = this.fb.group({
      organizationName : [''],
      webHookURL : ['',[ Validators.required,  Validators.pattern(this.urlPattern) ]],
      successRedirectURL: ['', [Validators.required, Validators.pattern(this.urlPattern)]],
      failureRedirectURL : ['',[ Validators.required, Validators.pattern(this.urlPattern)] ],
    });

    this.isLoggedin = true;
    // this.email = localStorage.getItem('username') ? localStorage.getItem('username') : '-';<---
    this.email = this.tokenData?.username ? this.tokenData?.username : '-';


    // this.role = localStorage.getItem('roles') ? localStorage.getItem('roles') : '-'; //<---
    this.role = this.tokenService.getRole() ? this.tokenService.getRole() : '-';

    console.log(" role service --->", this.role )
    // this.displayRole = JSON.parse(this.role)[0]; //<---
    this.displayRole = this.role[0];

    this.profileName = localStorage.getItem('profile') ? JSON.parse(localStorage.getItem('profile')) : ''
    // this.dataService.showHeader(true,localStorage.getItem('username')) //<---
    this.dataService.showHeader(true,this.tokenData.username);

    this.firstletter = this.profileName.firstName.charAt(0).toUpperCase();
    
    this.form.get('firstName').setValue(this.profileName.firstName);
    this.form.get('lastName').setValue(this.profileName.lastName);
    this.form.get('email').setValue(this.email);
    this.form.get('email').disable();

    this.getRealmConfig();

  }

  submit() {
    console.log("this.form",this.form)
  }
  submitOrganzationForm(){
    console.log("organization form : ",this.organizationForm);
  }
  changePassword() {
    const dialogRef = this.dialog.open(ConfirmModalComponent, {
      width: '700px',
      data: {
        type:'changePassword',
        message:"Are you sure you want to change password?"
      }
    });

    dialogRef.afterClosed().subscribe((result) => {
      console.log("modal closed:",result);
    });
  }

  cancelOrgForm(){
    console.log("Cancel button clicked");
     // eslint-disable-next-line @typescript-eslint/no-explicit-any
     this.consentService.getRealmConfig().subscribe((res:any) => {
      if (res && res.data) {
       console.log("getRealmConfig RESP : ",res.data);
       this.getRealmData = res?.data[0];
       this.organizationForm.get('successRedirectURL').setValue(this.getRealmData.successRedirectURL);
       this.organizationForm.get('failureRedirectURL').setValue(this.getRealmData.failureRedirectURL);
       this.organizationForm.get('webHookURL').setValue(this.getRealmData.webhook_url);
       this.organizationForm.get('organizationName').setValue(this.getRealmData.organizationName);
      }
    }, (error) => {
      console.error("Error occured while fetching getRealmConfig", error);
    });
  }

  updateOrgData(){
    console.log("Update button clicked");
    const body ={
      successRedirectURL : this.organizationForm.get('successRedirectURL').value,
      failureRedirectURL : this.organizationForm.get('failureRedirectURL').value,
      webhook_url : this.organizationForm.get('webHookURL').value,
      organizationName : this.organizationForm.get('organizationName').value,
    }
    console.log("updateOrgData BODY : ", body);
    
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    this.consentService.putRealmConfig(body).subscribe((res:any) => {
      if (res && res.message) {
        console.log("updateOrgData RESP : ",res);
        
        this.snackbar.open(res?.message, 'Dismiss', {
          duration: 5000
        });
      }
    }, (error) => {
      console.error("Error occured while fetching getRealmConfig", error);
    });

  }

  getRealmConfig(){
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    this.consentService.getRealmConfig().subscribe((res:any) => {
      if (res && res.data) {
       console.log("getRealmConfig RESP : ",res.data);
       this.getRealmData = res?.data[0];
       this.organizationForm.get('successRedirectURL').setValue(this.getRealmData.successRedirectURL);
       this.organizationForm.get('failureRedirectURL').setValue(this.getRealmData.failureRedirectURL);
       this.organizationForm.get('webHookURL').setValue(this.getRealmData.webhook_url);
       this.organizationForm.get('organizationName').setValue(this.getRealmData.organizationName);
      }
    }, (error) => {
      console.error("Error occured while fetching getRealmConfig", error);
    })
  }

}
