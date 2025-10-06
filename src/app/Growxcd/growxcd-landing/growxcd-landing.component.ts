import { Component } from '@angular/core';
// import { VdService } from './services/vd.service';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { ConsentService } from 'src/app/service/consent.service';
// import { VdModalComponent } from '../vd-modal/vd-modal.component';
import { DeviceDetectorService } from 'ngx-device-detector';
import { SessionDetails } from 'src/app/core/common/common.interface';
@Component({
  selector: 'app-growxcd-landing',
  templateUrl: './growxcd-landing.component.html',
  styleUrls: ['./growxcd-landing.component.scss']
})
export class GrowxcdLandingComponent {
  sessionDetails: SessionDetails;
  isDesktopDevice: boolean = false;
  isMobile: boolean = false;
  isTablet: boolean = false; 
  constructor(private service: ConsentService,
    private router: Router,
    private dialog: MatDialog,
    private deviceService: DeviceDetectorService,
    ) { }
  title = 'VD';
  
  ngOnInit(): void {
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    console.log("istab : ",this.isTablet);
    
    console.log("--->event", event)
    // const body = {
    //   "successRedirectURL": environment.redirectUrl + 'fiu/consents',
    //   "failureRedirectURL": ""
    // }
    // this.service.postGenerateSession('',body).subscribe((res) => {
    //   this.sessionDetails = res.data;
    //   console.log("res------->", res)
    // }, (error: any) => {
    //   console.error("Error while generating session.", error);
    // })
    //  <--- NEED TO UNCOMMENT ABOVE CODE FOR REDIRECT() --->
  }

  redirect() {
    window.open(this.sessionDetails?.redirectURL, "_self");
  }

  login() {
    this.router.navigate(['/auth/login']);
  }

  // openDialog() {
  //   const dialogRef = this.dialog.open(VdModalComponent, {
  //     width: '500px',
  //   });

  //   dialogRef.afterClosed().subscribe((result) => {
  //     if (result === 'closed') {
  //       this.ngOnInit();
  //       // Perform actions or update data in the parent component as needed
  //     }
  //   });
  // }
}
