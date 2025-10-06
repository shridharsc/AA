import { UserService } from './../../core/services/user.service';
import { Component, OnInit, ViewEncapsulation } from '@angular/core';
// import { environment } from 'src/environments/environment';
import { isRealmAdmin } from "src/app/middleware/permission";
import { CustomKeycloakService } from 'src/app/core/services/custom-keycloak.service';
import { ActivatedRoute, Router } from '@angular/router';
import { DataSharingService } from 'src/app/service/data-sharing.service';
import { GetTokenDataService } from 'src/app/service/get-token-data.service';

@Component({
  selector: 'app-org-setting',
  templateUrl: './org-setting.component.html',
  styleUrls: ['./org-setting.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class OrgSettingComponent implements OnInit {
  email: string;
  role;
  selectedIndex = 0;
  userRealName: string;
  isLoggedin: boolean = false;
  selectedTabIndex;
  tokenData ;
  constructor(private userService: UserService,
    private router: Router,
    private customKeycloakService: CustomKeycloakService,
    private route: ActivatedRoute,
    private dataService : DataSharingService,
    private tokenService : GetTokenDataService,

    ) { 
      route.queryParams.subscribe(p => {
        if(p['type'] === 'user') {
          this.selectedIndex = 0;
        }else if(p['type'] === 'role') {
          this.selectedIndex = 1;
        }else if(p['type'] === 'account'){
          this.selectedIndex = 2;
        }
      }); 
    }

  ngOnInit(): void {
    this.tokenData = this.tokenService.getTokenData();
    // this.customKeycloakService.isLoggedIn().then((response: boolean) => {
    //   this.isLoggedin = true;
    //   console.log("Logged in response:", response);
    //   if (response) {
      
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
    this.email = this.tokenData?.username ? this.tokenData?.username : '-';


    // this.role = localStorage.getItem('roles') ? localStorage.getItem('roles') : '-';
    this.role = this.tokenService.getRole() ? this.tokenService.getRole() : '-';

    this.userRealName = localStorage.getItem('userRealm') ? JSON.parse(localStorage.getItem('userRealm')).name : '-';

    this.getClients();

    // this.dataService.showHeader(true,localStorage.getItem('username')) //<---
    this.dataService.showHeader(true,this.tokenData?.username)
    console.log("this.tokenData?.username--->",this.tokenData?.username);

  }

  isAdmin() {
    return isRealmAdmin();
  }

  getClients() {
    const realm = this.customKeycloakService.getRealmFromDomain();
    this.userService.getRealmClients(realm).subscribe((res) => {
      const clientList = res
      for (let i = 0; i < clientList.length; i++) {
        if (clientList[i].clientId === 'angular') {
          const angularClientId = clientList[i].id;
          localStorage.setItem('angularClientId', angularClientId);
          break;
        }
      }
    })
  }
  onTabChange(event) {
    if(event.index == 0){
    this.selectedTabIndex = 'user';
    }
    else if(event.index == 1){
    this.selectedTabIndex = 'role';
    }
    else if(event.index == 2){
    this.selectedTabIndex = 'account';
    }
    // Navigate to the current route with query parameter
    this.router.navigate([], {
        relativeTo: this.route,
        queryParams: { type: this.selectedTabIndex },
        queryParamsHandling: 'merge' // This ensures existing query parameters are preserved
    });
}

}
