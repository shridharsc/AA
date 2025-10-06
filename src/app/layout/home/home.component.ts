import { Component, OnInit } from '@angular/core';
// import { DataSharingService } from 'src/app/service/data-sharing.service';
// import { Router } from '@angular/router';
// import { CustomKeycloakService } from 'src/app/core/services/custom-keycloak.service';
import { AgChartOptions } from 'ag-charts-community';
import { ConsentService } from 'src/app/service/consent.service';
import { DeviceDetectorService } from 'ngx-device-detector';
import { checkPermission } from "src/app/middleware/permission";
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  greetings;
  username;
  isLoggedin: boolean = false;
  public options: AgChartOptions;
  constentStyleData;
  isDesktopDevice:boolean;
  isMobile:boolean;
  isTablet:boolean
  portrait;
  isPortrait: boolean = false;
  tokenData;
  constructor(
    // private router: Router,
    // private customKeycloakService: CustomKeycloakService,
    // private dataService : DataSharingService,
    private consentService: ConsentService,
    private deviceService: DeviceDetectorService,

  ) {}

  ngOnInit() {
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    this.portrait = this.deviceService.getDeviceInfo()
    if(this.portrait) {
      if(this.portrait.orientation === 'portrait') {
        this.isPortrait = true;
      }
    }
    // this.dataService.showHeader(true,localStorage.getItem('username'))
    // this.customKeycloakService.isLoggedIn().then((response: boolean) => {
    //   if (response) {
    //     this.isLoggedin = true;
    //   } else {
    //     localStorage.clear();
    //     this.router.navigate(['/auth/login']);
    //   }
    // });
    // this.constentStyleData = window.localStorage.getItem('theme') ? JSON.parse(window.localStorage.getItem('theme')) : '';
    // this.appTheme();
  }

  // eslint-disable-next-line @typescript-eslint/no-wrapper-object-types
  getGreetings(): Promise<String> {
    const today = new Date()
    const curHr = today.getHours()

    if (curHr >= 5 && curHr < 12) {
      this.greetings = "Good morning";
    } else if (curHr >= 12 && curHr < 18) {
      this.greetings = "Good afternoon";
    } else {
      this.greetings = "Good evening";
    }
    return this.greetings
  }

  getUsername() {
    // this.username = localStorage.getItem('profile') ? JSON.parse(localStorage.getItem('profile'))?.username : '';<---
    this.username = localStorage.getItem('profile') ? JSON.parse(localStorage.getItem('profile'))?.username : '';

    return this.username;
  }

  // appTheme() {
  //   this.consentService.appTheme.subscribe((res)=>{
  //     this.constentStyleData = res
  //   })
  // }

  checkPermission(permission: string): boolean {
    // console.log("Permission in landscape:",checkPermission(permission));
    return checkPermission(permission);
  }
}
