import { Injectable } from '@angular/core';
import { JwtHelperService } from '@auth0/angular-jwt';
import { environment } from 'src/environments/environment';


@Injectable({
  providedIn: 'root'
})
export class GetTokenDataService {

  token;
  tokenData;
  constructor( private jwtHelperService : JwtHelperService ) { }

  getTokenData(){
    if(localStorage.getItem('token')){
      this.token = localStorage.getItem('token');
      const parsedToken = this.jwtHelperService.decodeToken(this.token);
      const resourceClientId=environment.resourceClientId;
      console.log("parsedToken --->",parsedToken);
      this.tokenData = {
        'user_groups' : parsedToken.user_groups,
        'resource_roles' : parsedToken.resource_access[resourceClientId]?.roles,
        'username':parsedToken.email
      }
      // console.log("tokenData--->",this.tokenData);
      
      return this.tokenData;
    }else{
      return undefined;
    }
    
  }

  test(){
    console.log("test log --->");
    return "test";
  }

  getRole() {
    const userRoles = [];
  
    if (localStorage.getItem('token')) {
      this.token = localStorage.getItem('token');
      const parsedToken = this.jwtHelperService.decodeToken(this.token);
  
      if (parsedToken.resource_access?.angular) {
        userRoles.push(...parsedToken.resource_access.angular.roles);
      }
  
      if (parsedToken.azp === 'angular-super') {
        userRoles.push('super-admin');
      }
  
      if (parsedToken.resource_access?.['realm-management']?.roles?.includes('realm-admin')) {
        userRoles.push('realm-admin');
      }
    }
  
    return userRoles;
  }
  
}
