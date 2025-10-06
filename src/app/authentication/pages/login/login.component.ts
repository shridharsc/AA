import { CustomKeycloakService } from 'src/app/core/services/custom-keycloak.service';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

// import { MatSnackBar } from '@angular/material/snack-bar';

import { KeycloakProfile } from 'keycloak-js';
// import { KeycloakService } from 'keycloak-angular';

// import { CustomKeycloakService } from './../../../core/services/custom-keycloak.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { DataSharingService } from 'src/app/service/data-sharing.service';
import { environment } from 'src/environments/environment';
import { GetTokenDataService } from 'src/app/service/get-token-data.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  subDomain: string = '';
  isLoggedIn: boolean = false;
  userProfile;
  tokenData ;
  realm;

  constructor(
    private router: Router,
    // private keycloak: KeycloakService,
    private customKeycloakService: CustomKeycloakService,
    private spinner: NgxSpinnerService,
    // private snackbar: MatSnackBar,
    private dataService : DataSharingService,
    private tokenService : GetTokenDataService,

  ) {
    console.log(window.location.hostname);
    if (window.location.hostname.split('.').length > 1) {
      this.subDomain = window.location.hostname.split('.')[0];
    } else {
      this.subDomain = `${environment.orgName}`;
    }

    console.log(this.subDomain);
  }

  ngOnInit(): void {
    this.tokenData = this.tokenService.getTokenData();
    this.spinner.show();
    this.customKeycloakService.isLoggedIn().then((value: boolean) => {
      this.isLoggedIn = value;
      // this.snackbar.open(`${value}`, 'Dismiss', {
      //   duration: 5000
      // });
      if (this.isLoggedIn) {
        this.customKeycloakService.keycloakjsInstance.loadUserProfile().then((profile: KeycloakProfile) => {
          console.log(profile);
          this.userProfile = profile;
          if (this.userProfile) {
            this.router.navigate(['fiu/home'])
            // this.dataService.showHeader(true,localStorage.getItem('username')) //<---           
            this.dataService.showHeader(true,this.tokenData?.username)

            // this.dataService.loggedInSubject.next(true)
            // this.dataService.loggedInName.next(localStorage.getItem('username'))
          }
        });
      } else {
        this.spinner.hide();
        this.login();
      }
    });
  //   this.customKeycloakService.getAllRealms().subscribe((realms: any) => {
  //     if (!realms.error) {
  //       console.log(realms);
  //       this.realm = realms.result.data;
  //       this.checkIfRealmExist();
        
  //     } else {
  //       this.snackbar.open(realms.message, 'Dismiss', {
  //         duration: 5000
  //       });
  //       this.spinner.hide();
  //     }
  //   }, (error: any) => {
  //     console.error(error);
  //     this.snackbar.open(error.message, 'Dismiss', {
  //       duration: 5000
  //     });
  //     this.spinner.hide();
  //   });
  }

  login() {
    let clientid;

    if (this.subDomain == 'master') {
      clientid = 'angular-super';
    } else {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      clientid = 'angular';
    }

    console.log()

    console.log('Login clicked!');
    this.router.navigate(['/auth'],
    {
        queryParams: {
            action: 'login',
            realm: environment.realm,
            clientid: environment.clientId
        }
    });
  }

  register() {
    console.log('Registered clicked!');
    // this.router.navigate(['/auth/register'])
    this.router.navigate(['/auth'],
    {
        queryParams: {
            action: 'register',
            realm: environment.realm,
            clientid: environment.clientId
        }
    });
  }

  // checkIfRealmExist() {
  //   let realmExist = false;
  //   this.realm.forEach((element: any) => {
  //     console.log(element);
  //     console.log(this.subDomain)
  //     if (element.realm == this.subDomain) {
  //       realmExist = true;
  //     }
  //   })
  //   if (!realmExist) {
  //     console.log(window.location);
  //     this.subDomain = 'comgo'
  //     window.location.replace(`${environment.redirectUrl}`);
  //   }
  // }

}
