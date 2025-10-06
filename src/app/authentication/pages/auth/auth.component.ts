import { Component, OnInit } from '@angular/core';
import { CustomKeycloakService } from '../../../core/services/custom-keycloak.service';
import {  Router } from '@angular/router';
import { JwtHelperService } from '@auth0/angular-jwt';
import { NgxSpinnerService } from 'ngx-spinner';
import { environment } from 'src/environments/environment';
import { DataSharingService } from 'src/app/service/data-sharing.service';
import { GetTokenDataService } from 'src/app/service/get-token-data.service';


export enum ActionType {
  login = "login",
  register = "register",
  return = "return",
}

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss'],
})
export class AuthComponent implements OnInit {
  // subdomain:any;
  tokenData; 
  constructor(
    private customKeycloakService: CustomKeycloakService,
    private router: Router,
    private jwtHelperService: JwtHelperService,
    private spinner: NgxSpinnerService,
    private dataService : DataSharingService,
    private tokenService : GetTokenDataService,
  ) {
    // this.tokenData = this.tokenService.getTokenData(); //<--

    this.spinner.show();
    const action = this.getParameterFromUrl('action');
    const realm = this.customKeycloakService.getRealmFromDomain();
    const clientId = environment.clientId;
    console.log(action, realm, clientId);
    console.log("route url",realm)
    if (action && clientId && realm) {
      if (action === ActionType.login || action === ActionType.register) {
        console.log(action, realm, clientId);
        this.customKeycloakService.initializeKeycloakjs()
          .then(() => {
            console.log('data1');
            this.customKeycloakService.keycloakjsInstance.login({
              action: action,
              redirectUri: `${window.location.origin}/auth?action=return&clientid=${clientId}&realm=${realm}`
            })
              .then((res) => {
                console.log(res);
              });
          });
      } else if (action === ActionType.return) {
        this.customKeycloakService.initializeKeycloakjs()
          .then(async () => {
            this.customKeycloakService.currentRealm = {
              name: realm,
              clientId: clientId,
              displayName: null,
            };
            const userRealm = {
              name: realm,
              clientId: clientId,
              displayName: null,
            };
            localStorage.setItem('userRealm', JSON.stringify(userRealm));
            const token = this.customKeycloakService._keycloakjsInstance.token;
            const exp = this.customKeycloakService._keycloakjsInstance.tokenParsed?.exp;
            const refreshToken = this.customKeycloakService._keycloakjsInstance.refreshToken;
            const refreshTokenExp = this.customKeycloakService._keycloakjsInstance.refreshTokenParsed?.exp;
            if (token && exp && refreshToken) {
              localStorage.setItem('token', token);
              localStorage.setItem('refreshToken', refreshToken);
              localStorage.setItem('tokenExp', exp.toString());
              localStorage.setItem('refreshTokenExp', refreshTokenExp.toString());
              const parsedToken = this.jwtHelperService.decodeToken(token);
              console.log("parsedToken",parsedToken);
              this.tokenData = parsedToken;
              // localStorage.setItem('username', parsedToken.email);
              let userRoles = [];
              if (parsedToken.resource_access.angular) {
                userRoles = (parsedToken.resource_access.angular.roles);
              }
              // if (parsedToken.userAccess) {
              //   let userAccess = JSON.stringify(parsedToken.userAccess);
              //   localStorage.setItem('userAccess', userAccess);
              // }
              console.log("parsedToken.resource_access",parsedToken.resource_access['resource-server'])
              if(parsedToken.resource_access){
                if(parsedToken.resource_access['resource-server']){
                  const roles = JSON.stringify(parsedToken.resource_access['resource-server'].roles)
                  console.log("auth--->",roles)
                  // localStorage.setItem('resource_roles', roles); //<---
                } 
              }
              if (parsedToken.user_groups) {
                const user_groups = JSON.stringify(parsedToken.user_groups);
                console.log("user_groups:", user_groups);
                // localStorage.setItem('user_groups', user_groups);
              }
              if (parsedToken.azp == 'angular-super') {
                userRoles.push('super-admin');
              }
              console.log(userRoles);
              console.log(parsedToken.resource_access['realm-management']?.roles.includes('realm-admin'));
              if (parsedToken.resource_access['realm-management']?.roles.includes('realm-admin')) {
                userRoles.push('realm-admin');
              }
              // localStorage.setItem('roles', JSON.stringify(userRoles));
              // dataService.setRoleValue(userRoles); //<--
              // this.router.navigate(['projects/discover']).then()

              await this.customKeycloakService._keycloakjsInstance.loadUserProfile().then((profile) => {
                console.log(profile);

                localStorage.setItem('profile', JSON.stringify(profile));
              })
              this.router.navigate(['fiu/home']).then();
              // this.dataService.showHeader(true,localStorage.getItem('username')) //<---
              this.dataService.showHeader(true,this.tokenData?.email)
              this.getAllRealmGroups();
            } else {
              this.router.navigate(['auth/login']).then();
            }
          });
      }
    } else {
      this.customKeycloakService.initializeKeycloakjs()
        .then(() => {
          console.log('data1');
          this.customKeycloakService.keycloakjsInstance.login({
            action: action,
            redirectUri: `${window.location.origin}/auth?action=return&clientid=${clientId}&realm=${realm}`
          })
            .then((res) => {
              console.log(res);
            });
        });
      // this.router.navigate(['auth/login']).then();
      // this.router.navigate(['projects/discover'])


    }
  }

  ngOnInit(): void {

  }

  getAllRealmGroups() {
    // this.tokenData = this.tokenService.getTokenData();    
    this.customKeycloakService.getAllRealmGroups().subscribe(allGroups => {
      // const userGroups = JSON.parse(localStorage.getItem('user_groups'));
      const userGroups = this.tokenData.user_groups;
      const allAttributes = [];

      userGroups.forEach(userGroup => {
        const matchingRealmGroup = allGroups.find(realmGroup => realmGroup.name === userGroup);

        if (matchingRealmGroup && matchingRealmGroup.attributes.userAccess) {
          const groupAttribute = matchingRealmGroup.attributes.userAccess;
          allAttributes.push(groupAttribute);
        }
      });

      const mergedAttributes = allAttributes.reduce((result, array) => result.concat(array), []);
      const attributes = [...new Set(mergedAttributes)];
      localStorage.setItem('userAccess', JSON.stringify(attributes));
    });
  }

  getParameterFromUrl(parameter: string) {
    console.log(parameter);
    const re = new RegExp(parameter + '=([a-zA-Z0-9-]+)&?');
    const results = re.exec(window.location.href);

    if (results) {
      return results[1];
    } else {
      return '';
    }
  }
}
