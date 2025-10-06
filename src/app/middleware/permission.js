import { JwtHelperService } from '@auth0/angular-jwt';
import { environment }from '../../environments/environment';

export function checkPermission(permission) {

    const jwtHelper = new JwtHelperService();
    const tokenData = localStorage.getItem('token');
    // console.log("tokenData --->", tokenData);
    
    // const totalAttributes = localStorage.getItem('userAccess');

    // const userAccess = totalAttributes.reduce((merged, obj) => ({ ...merged, ...obj }), {});
   
    // const userAccess = JSON.parse(localStorage.getItem('userAccess'));

    if (tokenData) {
        const decodedToken = jwtHelper.decodeToken(tokenData);
        const resourceClientId=environment.resourceClientId;
        const userAccess = decodedToken?.resource_access[resourceClientId]?.roles; 
        
        let hasPermission = userAccess.includes(permission)
       if(userAccess){
        if (hasPermission) {
            return true;
        }else{
            return false;
        }
       }else{
        return false
       }
    }
    return false;

    // const userAccess = JSON.parse(localStorage.getItem('resource_roles'));
    // if (userAccess) {
    //     let hasPermission = userAccess.includes(permission);
    //     if (hasPermission) {
    //         return true;
    //     } else {
    //         return false;
    //     }
    // } else {
    //     return false;
    // }

}

export function isRealmAdmin() {
    const jwtHelper = new JwtHelperService();
    const userRoles = [];

    if (localStorage.getItem('token')) {
      this.token = localStorage.getItem('token');
      const parsedToken = jwtHelper.decodeToken(this.token);
  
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
    // const role = localStorage.getItem('roles');
    const role = userRoles;
    console.log("ROLE ---->,",role);
    // const userAccess = JSON.parse(localStorage.getItem('userAccess'));
    // console.log("user access:", userAccess);
    let isAdmin = role.includes("realm-admin");
    if (isAdmin) {
        return true;
    } else {
        return false;
    }
}