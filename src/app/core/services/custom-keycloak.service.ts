import { Injectable } from '@angular/core';
import { KeycloakService } from 'keycloak-angular';
// import * as Keycloak from 'keycloak-js';
import Keycloak from 'keycloak-js';
import { Router } from '@angular/router';

// Realm Interface
import { Realm } from '../models/realm';

import { from, Observable, of, throwError } from 'rxjs';
import { tap, catchError, switchMap } from 'rxjs/operators';
import { HttpClient, HttpHeaders } from '@angular/common/http';
// import { MatSnackBar } from '@angular/material/snack-bar';
// import { NgxSpinnerService } from 'ngx-spinner';

// import { UserService } from './user.service';

// Environment
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})

export class CustomKeycloakService {

  DELAY_MS = 1000

  private _keycloakInstance: KeycloakService;
  public _keycloakjsInstance: Keycloak;
  private _currentRealm: Realm;
  keycloackURL: string = environment.keycloakUrl;
  realm = '';
  subdomain;
  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    this._keycloakInstance = new KeycloakService()
    this._keycloakjsInstance = new Keycloak()
    this._currentRealm = {
      name: "",
      displayName: "",
      clientId: ""
    }
    console.log("private route: ActivatedRoute",window.location.hostname)
    const realm = this.getRealmFromDomain()
    this.realm = realm;
    console.log("realm------->",realm)
    const keycloakConfig = {
      url: `${environment.keycloakUrl}`,
      // realm: `${environment.orgName}`,
      realm: realm,
      clientId: 'angular'
    };
    console.log("keycloakConfig---->",keycloakConfig)
    this._keycloakjsInstance = new Keycloak(keycloakConfig);
    this.keycloakInitializationState = this._keycloakjsInstance.init({
      checkLoginIframe: false,
      onLoad: 'check-sso',
      silentCheckSsoRedirectUri: window.location.origin + '/assets/silent-check-sso.html'
    });
  }

  keycloakInitializationState;


  get keycloakInstance(): KeycloakService {
    return this._keycloakInstance;
  }

  get keycloakjsInstance(): Keycloak {
    return this._keycloakjsInstance;
  }

  get currentRealm(): Realm {
    return this._currentRealm;
  }

  set currentRealm(value: Realm) {
    this._currentRealm = value;
  }
  public initializeKeycloak(realm: Realm, token, refreshToken): Promise<boolean> {
    // console.log(realm, token);
    return this._keycloakInstance.init({
      config: {
        url: `${environment.keycloakUrl}`,
        realm: realm.name,
        clientId: realm.clientId
      },
      loadUserProfileAtStartUp: true,
      initOptions: {
        // onLoad: 'login-required',
        checkLoginIframe: false,
        onLoad: 'check-sso',
        silentCheckSsoRedirectUri: window.location.origin + '/assets/silent-check-sso.html',
        // flow: 'implicit',
        token: token ? token : '',
        refreshToken: refreshToken ? refreshToken : ''
      },
    })
  }

  // public async getUserProfile() {
  //   await this._keycloakjsInstance.loadUserProfile().then((profile) => {
  //     console.log("user profile:", profile);
  //     return profile;
  //   });
  // } //UNUSED CODE

  public initializeKeycloakjs(): Promise<boolean> {
    // console.log(localStorage.getItem('token'), localStorage.getItem('refreshToken'));
    // // console.log(this._keycloakjsInstance.init())
    // return this._keycloakjsInstance.init({
    //   checkLoginIframe: false,
    //   onLoad: 'check-sso',
    //   silentCheckSsoRedirectUri: window.location.origin + '/assets/silent-check-sso.html',
    //   token: localStorage.getItem('token') ? localStorage.getItem('token') : '',
    //   refreshToken: localStorage.getItem('refreshToken') ? localStorage.getItem('refreshToken') : ''
    // });

    return this.keycloakInitializationState;

  }

  checkToken(): Observable<string> {
    console.log("token check");
    return from(this._keycloakjsInstance.updateToken(1800)).pipe(
      switchMap((refreshed: boolean) => {
        if (refreshed) {
          const token = this._keycloakjsInstance.token;
          const exp = this._keycloakjsInstance.tokenParsed?.exp;
          const refreshToken = this._keycloakjsInstance.refreshToken;
          const refreshTokenExp = this._keycloakjsInstance.refreshTokenParsed?.exp;
          
          localStorage.setItem('token', token);
          localStorage.setItem('refreshToken', refreshToken);
          localStorage.setItem('tokenExp', exp.toString());
          localStorage.setItem('refreshTokenExp', refreshTokenExp.toString());
  
          console.log("Token refreshed and updated in local storage:", token);
          return of(token);
        }
        return throwError('Token refresh failed');
      }),
      catchError((err) => {
        // Handle any errors that occur during token refresh.
        console.error('Token refresh failed:', err);
        return throwError(err);
      })
    );
  }

  async isLoggedIn() {
    this.checkToken();
    const realm = this.getRealmFromDomain()
    const keycloakConfig = {
      url: `${environment.keycloakUrl}`,
      realm: realm,
      clientId: 'angular'
    };

    const keycloak = new Keycloak(keycloakConfig);
    return keycloak.init({
      token: localStorage.getItem('token') ? localStorage.getItem('token') : '',
      refreshToken: localStorage.getItem('refreshToken') ? localStorage.getItem('refreshToken') : ''
    }).then(function (authenticated) {
      if (authenticated) {
        console.log("User is authenticated");
        // Check if the token needs to be refreshed
        // if (keycloak.isTokenExpired()) {
        //   keycloak.updateToken(environment.tokenRefreshTime) // Refresh the token, if within 5 seconds of expiration
        //     .then(function (refreshed) {
        //       if (refreshed) {
        //         console.log("Token refreshed");
        //         return true;
        //       }
        //       return true;
        //     })
        //     .catch(function () {
        //       console.error("Token refresh failed");
        //       return false;
        //     });
        // }
        return true;
      } else {
        console.log("User is not authenticated");
        return false;
      }
    }).catch(function (error) {
      console.error("Keycloak initialization error:", error);
    });

  }

  public async isLoggedInWithDelay(): Promise<boolean> {
    // console.log('data1110220');
    if (localStorage.getItem('token') && localStorage.getItem('userRealm') && localStorage.getItem('tokenExp')) {
      let realm;
      let tokenExp;
      realm = localStorage.getItem('userRealm');
      // const token = localStorage.getItem('token');
      // const refreshToken = localStorage.getItem('refreshToken');
      tokenExp = (localStorage.getItem('tokenExp') || '');
      if (realm == null) {
        // console.log('data1110220===');
        realm = JSON.parse(realm);
        await this.initializeKeycloakjs().then((res) => {
          console.log(res);

        }).catch((err) => {
          console.log(err);
          this.router.navigate(['/auth/login']);
        })


        tokenExp = parseInt(localStorage.getItem('tokenExp') || '0');
        if (Date.now() >= tokenExp * 1000) {
          console.log('test')

          this._keycloakjsInstance.updateToken(-1).then((res) => {
            // console.log(res);

            if (res) {
              localStorage.setItem('token', this._keycloakjsInstance.token || '')
              localStorage.setItem('refreshToken', this._keycloakjsInstance.refreshToken || '')
              localStorage.setItem('tokenExp', (this._keycloakjsInstance.tokenParsed?.exp)?.toString() || '')
              localStorage.setItem('refreshTokenExp', (this._keycloakjsInstance.refreshTokenParsed?.exp)?.toString() || '')
            } else {
              this.logout();
            }
          }).catch((err) => {

            console.log(err);
          });
        } else {
          console.log('Not Expired');
        }
      }
    } else {

      console.log('SSO expired');
      this.router.navigate(['/auth/login']);
    }

    return new Promise((resolve) => {
      // setTimeout(() => {
      //   this._keycloakjsInstance.isLoggedIn().then((value: boolean) => {
      //     if (value) {
      //       resolve(value);
      //     } else {
      //       resolve(value);
      //     }
      //   }).catch((err: any) => {
      //     console.log(err);
      //   })
      // }, this.DELAY_MS)
      // console.log("authentication:", this._keycloakjsInstance.authenticated);
      resolve((this._keycloakjsInstance.authenticated && localStorage.getItem('token')) ? true : false);
    });
  }

  public async logout() {
    const realm = this.getRealmFromDomain()
    const keycloakConfig = {
      url: `${environment.keycloakUrl}`,
      realm: realm,
      clientId: 'angular'
    };

    const keycloak = new Keycloak(keycloakConfig);

    keycloak.init({
      token: localStorage.getItem('token'),
      refreshToken: localStorage.getItem('refreshToken')
    })
      .then(authenticated => {
        if (authenticated) {
          console.log("User is authenticated");

          // Perform any actions you need after successful authentication

          // Call logout with proper redirectUri
          keycloak.logout({ redirectUri: `${environment.redirectUrl}` });
          // eslint-disable-next-line @typescript-eslint/no-unused-expressions
          this._keycloakjsInstance.logout
          localStorage.clear();
        } else {
          console.log("User is not authenticated");
        }
      })
      .catch(error => {
        console.error("Keycloak initialization error", error);
      });

  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getAllRealms(): Observable<any> {
    return this.http.get(this.keycloackURL + '/realm/getAllRealms').pipe(
      tap(data => data),
      catchError(this.handleError)
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  registerKeycloakUser(userData: any): Observable<any> {

    console.log(`Token: ${localStorage.getItem('token')}`);


    const config = {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      })
    }

    return this.http.post(this.keycloackURL + `/keycloak/registerKeycloakUser`, userData, config).pipe(
      tap(data => data),
      catchError(this.handleError)
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getAllRealmGroups(): Observable<any> {

    const config = {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      })
    }

    return this.http.get(this.keycloackURL + `/admin/realms/${this.realm}/ui-ext/groups?first=0&max=100&exact=false`, config).pipe(
      tap(data => data),
      catchError(this.handleError)
    );
  }

  /**
   * changePassword
   */
  public changePassword() {
    this._keycloakjsInstance.login({
      action: "UPDATE_PASSWORD",
    })
  }


  handleError(error) {
    let errorMessage;
    if (error.error instanceof ErrorEvent) {
      // client-side error
      // errorMessage = `Error: ${error.error.message}`;
      errorMessage = {
        errorMessage: error.error.message
      }
    } else {
      // errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
      if (error.error?.text === 'Access Denied') {
        errorMessage = {
          errorCode: error.status,
          errorMessage: error.error.text
        }
      } else {
        errorMessage = {
          errorCode: error.status,
          errorMessage: error.error
        }
      }
    }
    return throwError(errorMessage);
  }

  getRealmFromDomain() {
    // const currentUrl = 'vdcap-uat-fiu.electronicpay.in/'
    const currentUrl = window.location.hostname;

    const parts = currentUrl.split('.');
    // Check if there are more than 2 parts (e.g., subdomain.domain.com)
    if (parts.length > 2) {
      this.subdomain = parts[0];
    } else {
      this.subdomain = '';
    }
    let realm = '';
    console.log("this.subdomain",this.subdomain)
    realm = this.subdomain;
    if(window.location.hostname === 'localhost') {
      realm = environment.realm;
    }
    // if(this.subdomain) {
    //   if(this.subdomain.includes('-')){
    //     const subdomainName =  this.subdomain.split('-');
    //     realm = subdomainName[0]
    //   }else if(this.subdomain.includes('.')) {
    //     const subdomainName =  this.subdomain.split('.');
    //     realm = subdomainName[0]
    //   }else {
    //     realm = this.subdomain
    //   }
    // }else {
    //   realm = environment.realm
    // }
    // localStorage.setItem('realm',realm)
   return realm
  }
}
