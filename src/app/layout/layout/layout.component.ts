import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { CustomKeycloakService } from 'src/app/core/services/custom-keycloak.service';
// import { environment } from 'src/environments/environment';
import { checkPermission } from "src/app/middleware/permission";
import { RaiseConsentModalComponent } from 'src/app/models/raise-consent-modal/raise-consent-modal.component';
import { MatDialog } from '@angular/material/dialog';
import { DataSharingService } from 'src/app/service/data-sharing.service';
import { MatSidenav } from '@angular/material/sidenav';
import { ConsentService } from 'src/app/service/consent.service';
import { DeviceDetectorService } from 'ngx-device-detector';
import { SupportModalComponent } from 'src/app/models/support-modal/support-modal.component';
import { GetTokenDataService } from 'src/app/service/get-token-data.service';
import posthog from 'posthog-js';
import { PosthogService } from 'src/app/service/posthog.service';
@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss']
})
export class LayoutComponent implements OnInit {
  // subscriberId = environment.subscriberId;
  // applicationIdentifier = environment.applicationIdentifier;
  @ViewChild('sidenav1') sidenav1: MatSidenav;
  rightSidenavItems: { link: string; icon:string ; label: string;header:string, query?: object,role:string }[] = [];
  activeIconType: string | null = null;
  isExpanded = true;
  showSubmenu: boolean = false;
  showSubmenuitems: boolean = false;
  showFiuSubmenuitems:boolean = false;
  isShowing = true;
  showSubSubMenu: boolean = false;
  isDesktopDevice : boolean
  constentStyleDat;
  opened:boolean;
  imageLink;
  tokenData;
  constentStyleData;
  events: string[] = []; // Define the events property as an array
  // styles = {
  //   bellButton: {
  //     root: {
  //       svg: {
  //         color: 'black',
  //         width: '45px',
  //         height: '40px',
  //         fill: 'rgb(236,239,254)',
  //       },
  //     },
  //     dot: {
  //       rect: {
  //         fill: 'rgb(221, 0, 49)',
  //         strokeWidth: '0.2',
  //         stroke: 'black',
  //         width: '3.5px',
  //         height: '3.5px',
  //       },
  //       left: '40%',
  //     },
  //   },
  //   header: {
  //     root: {
  //       backgroundColor: 'rgb(236,239,254)',
  //       '&:hover': { backgroundColor: '' },
  //       '.some_class': { color: '' },
  //     },
  //   },
  //   layout: {
  //     root: {
  //       backgroundColor: 'rgb(236,239,254)',
  //     },
  //   },
  //   popover: {
  //     arrow: {
  //       backgroundColor: '',
  //       border: '',
  //     },
  //   },
  // }; //nedd to check

  // sessionLoaded = (data: unknown) => {
  //   console.log('loaded', { data });
  // }; //NEED TO CHECK
  username: string;
  firstletter;
  userRole;
  consentFlag: boolean = false;
  isClicked: boolean = false;
  isMobile: boolean;
  isTablet : boolean;
  isHome: boolean;
  profileName;
  activityPermission = ['read-consent','read-fiRequest']
  settingPermissions = ['read-user','read-role','read-group','read-appearance','read-appearance','read-home']
  // relmRole = localStorage.getItem('roles');
  relmRole;
  userRealm ;
  appearanceUrl;
  realm : string;
  profile;
  posthog = posthog
  constructor(
    private customKeycloakService: CustomKeycloakService,
    private dialog: MatDialog,
    private router: Router,
    private dataService : DataSharingService,
    private consentService: ConsentService,
    private deviceService: DeviceDetectorService,
    private tokenService : GetTokenDataService,
    private posthogService: PosthogService
  ) {  }

  ngOnInit(): void {
    this.profile = localStorage.getItem('profile') ? JSON.parse(localStorage.getItem('profile')) : '';
    console.log("this.profile----->",this.profile)
    this.posthogService.trackSignupEvent(this.profile.email);
    this.tokenData = this.tokenService.getTokenData();
    this.relmRole = this.tokenService.getRole();
    this.userRealm = localStorage.getItem('userRealm');
    console.log("userRealm :", this.userRealm);
    if (this.userRealm) {
      this.userRealm = JSON.parse(this.userRealm);
      this.realm = this.userRealm.name;
      console.log("userRealm name:", this.realm); 
    } else {
      console.log("No userRealm found in localStorage.");
    }
    console.log("url",this.router.url)
    if(this.router.url.includes('fiu/consents')) {
      this.activeIconType = 'insights'
    }
    else if(this.router.url.includes('fiu/requests')) {
      this.activeIconType = 'insights'
    }
    else if(this.router.url.includes('fiu/dashboard')) {
      this.activeIconType = 'insights'
    } 
    else if(this.router.url.includes('fiu/analytical_report')) {
      this.activeIconType = 'insights'
    }
    else if(this.router.url.includes('fiu/org')) {
      this.activeIconType = 'settings'
    }
    else if(this.router.url.includes('fiu/branding')) {
      this.activeIconType = 'settings'
    }
    else if(this.router.url.includes('fiu/users')) { 
      this.activeIconType = 'settings'
    }
    else if(this.router.url.includes('fiu/roles')) { 
      this.activeIconType = 'settings'
    }
    else if(this.router.url.includes('fiu/aggregators')) { 
      this.activeIconType = 'settings'
    }
    else if(this.router.url.includes('fiu/groups')) { 
      this.activeIconType = 'settings'
    }
    else if(this.router.url.includes('fiu/product/addProduct')) { 
      this.activeIconType = 'product'
    }else if(this.router.url.includes('fip/consents')) { 
      this.activeIconType = 'FIP'
    }
    else if(this.router.url.includes('fip/requests')) { 
      this.activeIconType = 'FIP'
    }
    else if(this.router.url.includes('fip/linked-account')) { 
      this.activeIconType = 'FIP'
    }
    else{
      this.activeIconType = ''
    }
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    console.log("isDesktopDevice",this.isDesktopDevice,this.isMobile,this.isTablet);
    this.constentStyleData = window.localStorage.getItem('theme') ? JSON.parse(window.localStorage.getItem('theme')) : '';
    this.imageLink = this.constentStyleData['imageLink'] ? this.constentStyleData['imageLink'] : ''
    window.addEventListener('message', this.receiveMessageFromParent.bind(this));
    // this.username = localStorage.getItem('username') ? localStorage.getItem('username') : '-';<---
    this.username = this.tokenData?. username ? this.tokenData?. username : '-';

    // this.userRole = localStorage.getItem('roles');
    this.userRole = this.tokenService.getRole();

    this.profileName = localStorage.getItem('profile') ? JSON.parse(localStorage.getItem('profile')) : ''
    this.firstletter = this.profileName.firstName.charAt(0).toUpperCase();
    // this.appTheme();
    this.dataService.clicked.subscribe(() => {
      this.isClicked = true;
      this.onStart();
    });
    this.rightSidenavItems = [
      { link: '/fiu/consents', icon: 'fact_check', label: 'Consents',header:'Activity',role:'read-consent' },
      { link: '/fiu/requests', icon: 'currency_rupee', label: 'Data requests',header:'Activity',role:'read-fiRequest'},
      { link: '/fiu/dashboard', icon: 'bar_chart', label: 'Dashboard',header:'Activity',role:'read-home' },
      { link: '/fiu/analytical_report', icon: 'search_insight', label: 'Analytical Activity',header:'Activity',role:'read-home' }
      
    ]
    this.consentFlag = true;
    if(this.router.url.includes('fiu/previewConsent')) {
      this.isDesktopDevice = true;
    }

    if(this.relmRole.includes('realm-admin')){
      console.log("<--- relmRole",this.relmRole, this.relmRole === 'superAdmin');      
      this.appearanceUrl = '/fiu/appearance'
    }else{
      console.log("<--- relmRole",this.relmRole, this.relmRole === 'superAdmin');
      this.appearanceUrl = '/fiu/branding'
    }

  }

  checkPermission(permission: string): boolean {
    // console.log("Permission in landscape:",checkPermission(permission));
    return checkPermission(permission);
  }

  checkMainPermission(activePermissions) {
    // const permissions = JSON.parse(localStorage.getItem('resource_roles')); <---
    
    const permissions = this.tokenData?.resource_roles;
    // console.log('permissions ---> ',permissions);

    let count = 0;
    // eslint-disable-next-line prefer-const
    for(let role of activePermissions) {
      if(permissions.includes(role)) {
        count = count +1;
      }
    }
    // console.log("displaycount",count)
    if(count > 0) {
      return true;
    }else {
      return false;
    }
  }

  receiveMessageFromParent(event: MessageEvent) {
    // Access the received data
    if (event.data && event.data !== 'supported' && event.data !== 'unsupported' && event.data !== 'unchanged' && event.data?.type !== "webpackOk" && event.data?.type !== "webpackClose") {
      const serializedData = event.data;
      console.log("serializedData",serializedData)
      try {
        if (serializedData) {
            this.constentStyleData = JSON.parse(serializedData);
        }
      } catch (error) {
        console.log("error",error)
      }
      console.log("this.constentStyleData",this.constentStyleData)
    }
   
  }
 
  toggleMenu(){
    this.opened = !this.opened;
  }

  logout() {
    console.log('keycloak instance:',this.customKeycloakService.keycloakInstance.getKeycloakInstance());
    this.customKeycloakService.logout();
    // if (this.customKeycloakService.keycloakInstance.getKeycloakInstance()) {
    
    // } else {
    // }
  }
openRightSidenav(iconType: string) {
  const isSidenavOpen = this.sidenav1.opened;

  if (isSidenavOpen && this.activeIconType === iconType) {
    // Close the sidenav if it's already open and the same icon is clicked
    this.sidenav1.close();
    this.activeIconType = null;
  } else {
    // Update the active icon type
    this.activeIconType = iconType;

    if (iconType === 'insights') {
      this.consentFlag = true;
      this.rightSidenavItems = [
        { link: '/fiu/consents', icon: 'fact_check', label: 'Consents',header:'Activity',role:'read-consent'  },
        { link: '/fiu/requests', icon: 'currency_rupee', label: 'Data requests',header:'Activity',role:'read-fiRequest'  },
        { link: '/fiu/dashboard', icon: 'bar_chart', label: 'Dashboard',header:'Activity',role:'read-home'  },
        { link: '/fiu/analytical_report', icon: 'search_insights', label: 'Analytical report',header:'Activity',role:'read-home' }
      ];
    } else if (iconType === 'settings') {
      this.consentFlag = false;
      this.rightSidenavItems = [
        { link: '/fiu/profile', icon: 'account_box', label: 'Profile', header:'Settings',role:'read-home'},
        // { link: '/fiu/fiudetails', icon: 'group', label: 'FIU', header:'Settings'},
        // { link: '/fiu/password', icon: 'password', label: 'Password',header:'Settings' },
        { link: this.appearanceUrl, icon: 'draw', label: 'Appearance',header:'Settings',role:'read-appearance' },
        { link: '/fiu/users', icon: 'group', label: 'Users' ,header:'Settings',role:'read-user' },
        { link: '/fiu/roles', icon: 'manage_accounts', label: 'Roles',header:'Settings',role:'read-role' },
        { link: '/fiu/groups', icon: 'groups', label: 'Groups',header:'Settings',role:'read-group' },
        { link: '/fiu/aggregators', icon: 'account_tree', label: 'Account aggregators',header:'Settings',role:'read-aggregator' }
      ];
    } else if (iconType === 'FIP') {
      console.log("fip--->")
      this.consentFlag = false;
      this.rightSidenavItems = [
        { link: '/fip/consents', icon: 'fact_check', label: 'Consents' ,header:'Activity',role:'read-consent' },
        { link: '/fip/requests', icon: 'currency_rupee', label: 'Data requests' ,header:'Activity',role:'read-fiRequest' },
        { link: '/fip/linked-account', icon: 'link', label: 'Linked accounts' ,header:'Activity',role:'read-linkAccount' },
      ];
    }
    // else if(iconType === 'product') {
    //   this.consentFlag = false;
    //   this.rightSidenavItems = [
    //     { link: '/fiu/products', icon: 'category', label: 'All products' ,header:'Product Configration' },
    //   ];
    // }
    // Open the sidenav
    this.sidenav1.open();
    console.log("this.sidenav1",this.sidenav1)

    if (this.rightSidenavItems.length > 0) {
      // Navigate to the first link
      this.router.navigate([this.rightSidenavItems[0].link], { queryParams: this.rightSidenavItems[0].query });
    }
  }
}


onStart(){
  console.log("im here",this.sidenav1._animationState)
  if (this.rightSidenavItems.length > 0) {
    this.sidenav1.toggle();
  }
  this.consentService.branding.next(this.sidenav1._animationState)
}

checkIcon(icon){
  console.log("test--->",this.sidenav1._animationState)
  this.activeIconType = icon;
  console.log(icon)
  if (icon === 'home' || icon === 'dashboard' || icon === 'supports' || icon === 'logo' || icon === 'product'){
    this.sidenav1.close();
  }
  this.consentService.branding.next(this.sidenav1._animationState)
  console.log("pageview---->")
  posthog.capture('$pageview');
}

openDialog() {
  this.toggleMenu();
  const dialogRef = this.dialog.open(RaiseConsentModalComponent, {
    width: '500px',
  });

  dialogRef.afterClosed().subscribe((result) => {
    if (result === 'closed') {
      this.ngOnInit();
      // Perform actions or update data in the parent component as needed
    }
  });
}

openSupportModal() {
  const dialogRef = this.dialog.open(SupportModalComponent, {
    width: '700px'
  });

  dialogRef.afterClosed().subscribe((result) => {
    if (result === 'closed') {
      // Perform actions or update data in the parent component as needed
    }
  });
}
isActiveRoute(route: string): boolean {
  return this.router.url.includes(route);
}

  posthogCall() {
    console.log("pageview---->")
    posthog.capture('$pageview');
  }
}
