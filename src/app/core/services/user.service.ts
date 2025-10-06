import { Injectable } from '@angular/core';

import { Observable, throwError } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { HttpClient, HttpHeaders,HttpRequest } from '@angular/common/http';
import {  group, UserToGroup, createChildGroup,rolesToGroup, getPolicy, postAddRole, getRoleName, postRolePolicy, GetGroupData, postRoleMapping, getRoles, apiVersion } from '../../api-endpoints/api-endpoints';
// Environment
import { environment } from 'src/environments/environment';
import { CustomKeycloakService } from './custom-keycloak.service';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  baseURL: string = environment.authServerUrl+`/api/resource-server/home?targetPath=`; ///api/resource-server/home?targetPath=
  authURL: string = environment.authServerUrl;
  apiSixURL : string = environment.apiSixUrl;
  commonURL : string = environment.commonUrl;
  keycloakURL: string = environment.keycloakUrl;
  realm: string = '';
  subdomain;
  policies = {
    produtCreate:'product:create',
    productRead:'product:read',
    productDelete:'product:delete',
    productUpdate:'product:update',
    roleCreate:'role:create',
    roleRead:'role:read',
    roleDelete:'role:delete',
    roleUpdate:'role:update',
    groupCreate:'group:create',
    groupRead:'group:read',
    groupDelete:'group:delete',
    groupUpdate:'group:update',
    userCreate:'user:create',
    userRead:'user:read',
    userDelete:'user:delete',
    userUpdate:'user:update',
    appearanceRead:'appearance:read',
    appearanceUpdate:'appearance:update',
    consentCreate:'consent:create',
    consentRead:'consent:read',
    consentDelete:'consent:delete',
    consentUpdate:'consent:update',
    fiRequestCreate:'firequest:create',
    fiRequestRead:'firequest:read',
    fiRequestDelete:'firequest:delete',
    fiRequestUpdate:'firequest:update',
    homeRead:'home:read',
    homeCreate:'home:create'
  };
  constructor(
    private http: HttpClient,
    private customKeyCloak: CustomKeycloakService
  ) {
    this.realm = this.customKeyCloak.getRealmFromDomain();
   }
  
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getRealmClients(realm: string): Observable<any> {

    // let config = {
    //   headers: new HttpHeaders({
    //     'Authorization': `Bearer ${localStorage.getItem('token')}`
    //   })
    // }

    return this.http.get(`${this.keycloakURL}/admin/realms/${realm}/clients`).pipe(
      tap(data => data),
      catchError(this.handleError)
    );
  }

// api integration for groups component
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  addGroup( payload: any): Observable<any>{
    const config = {
      headers: new HttpHeaders({
        'permissions': `['${this.policies.groupCreate}']`
      })
    }
    return this.http.post(`${this.apiSixURL}${this.commonURL}${group}`,payload,config).pipe(
    // return this.http.post(this.baseURL + `${group}`,payload,config).pipe(//REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    );
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getAllGroups(): Observable<any>{
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['${this.policies.groupRead}']`
      })
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${group}?realm=${this.realm}`,configuration).pipe(
    // return this.http.get(this.baseURL + `${group}?realm=${this.realm}`,configuration).pipe(//REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    );
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getGroupData(): Observable<any>{
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['group:read']`
      })
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}/realm/${this.realm}${GetGroupData}`,configuration).pipe(
    // return this.http.get(this.baseURL + `/api/fiu/${apiVersion}/realm/${this.realm}${GetGroupData}`,configuration).pipe(//REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    );
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getGroupDataById(groupId): Observable<any>{
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['${this.policies.groupRead}']`
      })
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${group}/${groupId}?realm=${this.realm}`,configuration).pipe(
    // return this.http.get(this.baseURL + `${group}/${groupId}?realm=${this.realm}`,configuration).pipe(//REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    );
  }
 
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  deleteGroup(groupId): Observable<any>{
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['${this.policies.groupDelete}']`
      })
    }
    return this.http.delete(`${this.apiSixURL}${this.commonURL}${group}/${groupId}?realm=${this.realm}`,configuration).pipe(
    // return this.http.delete(this.baseURL + `${group}/${groupId}?realm=${this.realm}`,configuration).pipe(//REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  editGroup(payload: any): Observable<any>{
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['${this.policies.groupUpdate}']`
      })
    }
    return this.http.put(`${this.apiSixURL}${this.commonURL}${group}`,payload,configuration).pipe(
    // return this.http.put(this.baseURL + `${group}`,payload,configuration).pipe(//REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  addUserToGroup(payload: any){
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['${this.policies.groupCreate}']`
      })
    }
    return this.http.post(`${this.apiSixURL}${this.commonURL}${UserToGroup}`,payload,configuration).pipe(
    // return this.http.post(this.baseURL + `${UserToGroup}`,payload,configuration).pipe(//REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    );
  }
  // removeUserFromGroup(payload: any): Observable<any>{
  //   let config = {
  //     headers: new HttpHeaders({
  //       'Authorization': `Bearer ${localStorage.getItem('token')}`
  //     })
  //   }
  //   return this.http.delete(this.baseURL + `${UserToGroup}?realm=${this.realm}`,payload,config).pipe(
  //     tap(data => data),
  //     catchError(this.handleError)
  //   ); 
  // }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  removeUserFromGroup(payload: any): Observable<any> {
    const url = `${this.apiSixURL}${this.commonURL}${UserToGroup}?realm=${this.realm}`;
    // const url = this.baseURL + `${UserToGroup}?realm=${this.realm}`;//REMOVEAUTH

    const request = new HttpRequest('DELETE', url, payload, {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
        'permissions': `['${this.policies.groupDelete}']`
      })
    });

    return this.http.request(request);
}
  getGroupMembers(groupId){
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['${this.policies.groupRead}']`
      })
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${UserToGroup}?realm=${this.realm}&groupId=${groupId}`,configuration).pipe(
    // return this.http.get(this.baseURL + `${UserToGroup}?realm=${this.realm}&groupId=${groupId}`,configuration).pipe(//REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    );
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  createChildGroup(payload: any): Observable<any>{
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['${this.policies.groupCreate}']`
      })
    }
    return this.http.post(`${this.apiSixURL}${this.commonURL}${createChildGroup}` , payload,configuration).pipe(
    // return this.http.post(this.baseURL + `${createChildGroup}` , payload,configuration).pipe(//REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    );
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getRealmRoles(): Observable<any>{
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['${this.policies.roleRead}']`
      })
    }
    // return this.http.get(this.baseURL + `${getRealmRoles}?realm=${this.realm}`,config).pipe(
    //   tap(data => data),
    //   catchError(this.handleError)
    // );
    return this.http.get(`${this.apiSixURL}${this.commonURL}${getRoles}`,configuration).pipe(
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${getRoles}`,configuration).pipe(//REMOVEAUTH
      // return this.http.put(this.baseURL + `/api/fiu/v1/aggregator/setDefault/${aggregatorId}`, payload, config).pipe(
        tap(data => data),
        catchError(this.handleError)
      );
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  addRolesToGroup(payload: any): Observable<any>{
    const config = {
      headers: new HttpHeaders({
        'permissions': `['role:create']`
      })
    }
    return this.http.post(`${this.apiSixURL}${this.commonURL}${rolesToGroup}`,payload,config).pipe(
    // return this.http.post(this.baseURL + `${rolesToGroup}`,payload,config).pipe(//REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    );
  }
  // deleteRoleOfGroup(payload: any, groupId): Observable<any>{
  //   let config = {
  //     headers: new HttpHeaders({
  //       'Authorization': `Bearer ${localStorage.getItem('token')}`
  //     })
  //   }
  //   return this.http.delete(this.baseURL + `${rolesToGroup}?realm=${this.realm}&groupId=${groupId}`,payload,config).pipe(
  //     tap(data => data),
  //     catchError(this.handleError)
  //   );
  // }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  deleteRoleOfGroup(payload: any, groupId: string): Observable<any> {
    const url = `${this.apiSixURL}${this.commonURL}${rolesToGroup}?realm=${this.realm}&groupId=${groupId}`;
    // const url = this.baseURL + `${rolesToGroup}?realm=${this.realm}&groupId=${groupId}`;//REMOVEAUTH

    const request = new HttpRequest('DELETE', url, payload, {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
        'permissions': `['role:delete']`
      })
    });

    return this.http.request(request);
}
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getGroupRoles(groupId): Observable<any>{
    const config = {
      headers: new HttpHeaders({
        'permissions': `['${this.policies.roleRead}']`
      })
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${rolesToGroup}/${groupId}?realm=${this.realm}`,config).pipe(
    // return this.http.get(this.baseURL + `${rolesToGroup}/${groupId}?realm=${this.realm}`,config).pipe(//REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    );  

  }
// api integration for groups component ends


  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  addGroupToRealm(realm: string, payload: any): Observable<any> {

    // let config = {
    //   headers: new HttpHeaders({
    //     'Authorization': `Bearer ${localStorage.getItem('token')}`
    //   })
    // }

    return this.http.post(this.keycloakURL + `/admin/realms/${realm}/groups`, payload).pipe(
      tap(data => data),
      catchError(this.handleError)
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  editGroupOfRealm(realm: string, payload: any, groupId): Observable<any> {

    // let config = {
    //   headers: new HttpHeaders({
    //     'Authorization': `Bearer ${localStorage.getItem('token')}`
    //   })
    // }

    return this.http.put(this.keycloakURL + `/admin/realms/${realm}/groups/${groupId}`, payload).pipe(
      tap(data => data),
      catchError(this.handleError)
    );
  }

  // removeRoleFromGroup(realm: string, groupId: string, clientId: string, payload: any): Observable<any> {

  //   let config = {
  //     headers: new HttpHeaders({
  //       'Authorization': `Bearer ${localStorage.getItem('token')}`
  //     })
  //   }

  //   return this.http.post(this.baseURL + `/keycloak/removeRoleFromGroup/${realm}/${groupId}/${clientId}`, payload, config).pipe(
  //     tap(data => data),
  //     catchError(this.handleError)
  //   );
  // }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getClientRoles(realm: string, clientId: string): Observable<any> {

    // let config = {
    //   headers: new HttpHeaders({
    //     'Authorization': `Bearer ${localStorage.getItem('token')}`
    //   })
    // }
    return this.http.get(`${this.apiSixURL}${this.commonURL}/realmRoles/${realm}/${clientId}`).pipe(
    // return this.http.get(this.baseURL + `/api/fiu/${apiVersion}/realmRoles/${realm}/${clientId}`).pipe(//REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  assignRole(userId, groupId): Observable<any> {

    // let config = {
    //   headers: new HttpHeaders({
    //     'Authorization': `Bearer ${localStorage.getItem('token')}`
    //   })
    // }

    return this.http.put(this.keycloakURL + `/admin/realms/${this.realm}/users/${userId}/groups/${groupId}`, {}).pipe(
      tap(data => data),
      catchError(this.handleError)
    );
  }

  activate_deactivateUser(userId,payload){
    // let config = {
    //   headers: new HttpHeaders({
    //     'Authorization': `Bearer ${localStorage.getItem('token')}`
    //   })
    // }

    return this.http.put(this.keycloakURL + `/admin/realms/${this.realm}/users/${userId}`, payload).pipe(
      tap(data => data),
      catchError(this.handleError)
    );
  }

  deleteUser(userId){
    // let config = {
    //   headers: new HttpHeaders({
    //     'Authorization': `Bearer ${localStorage.getItem('token')}`
    //   })
    // }

    return this.http.delete(this.keycloakURL + `/admin/realms/${this.realm}/users/${userId}`).pipe(
      tap(data => data),
      catchError(this.handleError)
    );
  }

  deleteRole(payload){
    // let config = {
    //   headers: new HttpHeaders({
    //     'Authorization': `Bearer ${localStorage.getItem('token')}`
    //   })
    // }

    // return this.http.delete(this.keycloakURL + `/admin/realms/${this.realm}/roles-by-id/${roleId}`).pipe(
    //   tap(data => data),
    //   catchError(this.handleError)
    // );
    // let config = {
    //   headers: new HttpHeaders({
    //     'permissions': `['${this.policies.roleDelete}']`
    //   })
    // }
   
    // return this.http.delete(`${this.authURL}/api/resource-server/home?targetPath=/api/fiu/v1/role?realm=${this.realm}`, payload,config).pipe(
    // // return this.http.put(this.baseURL + `/api/fiu/v1/aggregator/status/${aggregatorId}`, payload, config).pipe(
    //   tap(data => data),
    //   catchError(this.handleError)
    // );
    const url = `${this.apiSixURL}${this.commonURL}/role?realm=${this.realm}`
    // const url = `${this.authURL}/api/resource-server/home?targetPath=/api/fiu/${apiVersion}/role?realm=${this.realm}`//REMOVEAUTH
    const request = new HttpRequest('DELETE', url, payload, {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
        'permissions': `['${this.policies.roleDelete}']`
      })
    });
    return this.http.request(request);
  }


  aggregator_deactivate(aggregatorId,payload){
    const config = {
      headers: new HttpHeaders({
        'permissions': `['aggregator:update']`
      })
    }
    return this.http.put(`${this.apiSixURL}${this.commonURL}/aggregator/status/${aggregatorId}`, payload,config).pipe(
    // return this.http.put(`${this.authURL}/api/resource-server/home?targetPath=/api/fiu/${apiVersion}/aggregator/status/${aggregatorId}`, payload,config).pipe(//REMOVEAUTH
    // return this.http.put(this.baseURL + `/api/fiu/v1/aggregator/status/${aggregatorId}`, payload, config).pipe(
      tap(data => data),
      catchError(this.handleError)
    );
  }

  aggregator_setDefault(aggregatorId,payload){
    const config = {
      headers: new HttpHeaders({
        'permissions': `['aggregator:update']`
      })
    }
    return this.http.put(`${this.apiSixURL}${this.commonURL}/aggregator/setDefault/${aggregatorId}`, payload,config).pipe(
    // return this.http.put(`${this.authURL}/api/resource-server/home?targetPath=/api/fiu/${apiVersion}/aggregator/setDefault/${aggregatorId}`, payload,config).pipe(//REMOVEAUTH
    // return this.http.put(this.baseURL + `/api/fiu/v1/aggregator/setDefault/${aggregatorId}`, payload, config).pipe(
      tap(data => data),
      catchError(this.handleError)
    );
  }

  getPolicy() {
    const config = {
      headers: new HttpHeaders({
        'permissions': `['${this.policies.roleRead}']`
      })
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${getPolicy}`,config).pipe(
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${getPolicy}`,config).pipe(//REMOVEAUTH
      // return this.http.put(this.baseURL + `/api/fiu/v1/aggregator/setDefault/${aggregatorId}`, payload, config).pipe(
        tap(data => data),
        catchError(this.handleError)
      );
  }

  postAddRole(payload) {
    const config = {
      headers: new HttpHeaders({
        'permissions': `['${this.policies.roleCreate}']`
      })
    }
    return this.http.post(`${this.apiSixURL}${this.commonURL}${postAddRole}?realm=${this.realm}`,payload,config).pipe(
    // return this.http.post(`${this.baseURL}${postAddRole}?realm=${this.realm}`,payload,config).pipe(//REMOVEAUTH
      // return this.http.put(this.baseURL + `/api/fiu/v1/aggregator/setDefault/${aggregatorId}`, payload, config).pipe(
        tap(data => data),
        catchError(this.handleError)
      );
  }

  postAddRoleWithPermission(payload) {
    const config = {
      headers: new HttpHeaders({
        'permissions': `['${this.policies.roleCreate}']`
      })
    }
    return this.http.post(`${this.apiSixURL}${this.commonURL}${postAddRole}?realm=${this.realm}`,payload,config).pipe(
    // return this.http.post(`${this.baseURL}${postAddRole}?realm=${this.realm}`,payload,config).pipe(//REMOVEAUTH
      // return this.http.put(this.baseURL + `/api/fiu/v1/aggregator/setDefault/${aggregatorId}`, payload, config).pipe(
        tap(data => data),
        catchError(this.handleError)
      );
  }

  updateRoleWithPermission(payload) {
    const config = {
      headers: new HttpHeaders({
        'permissions': `['role:update']`
      })
    }
    return this.http.put(`${this.apiSixURL}${this.commonURL}${postAddRole}?realm=${this.realm}`,payload,config).pipe(
    // return this.http.put(`${this.baseURL}${postAddRole}?realm=${this.realm}`,payload,config).pipe(//REMOVEAUTH
      // return this.http.put(this.baseURL + `/api/fiu/v1/aggregator/setDefault/${aggregatorId}`, payload, config).pipe(
        tap(data => data),
        catchError(this.handleError)
      );
  }

  getRoleName(roleName) {
    const config = {
      headers: new HttpHeaders({
        'permissions': `['${this.policies.roleRead}']`
      })
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${getRoleName}?realm=${this.realm}&roleName=${roleName}`,config).pipe(
    // return this.http.get(`${this.baseURL}${getRoleName}?realm=${this.realm}&roleName=${roleName}`,config).pipe(//REMOVEAUTH
      // return this.http.put(this.baseURL + `/api/fiu/v1/aggregator/setDefault/${aggregatorId}`, payload, config).pipe(
        tap(data => data),
        catchError(this.handleError)
      );
  }

  postRolePolicy(payload) {
    const config = {
      headers: new HttpHeaders({
        'permissions': `['${this.policies.roleCreate}']`
      })
    }
    return this.http.post(`${this.apiSixURL}${this.commonURL}${postRolePolicy}?realm=${this.realm}`,payload,config).pipe(
    // return this.http.post(`${this.baseURL}${postRolePolicy}?realm=${this.realm}`,payload,config).pipe(//REMOVEAUTH
      // return this.http.put(this.baseURL + `/api/fiu/v1/aggregator/setDefault/${aggregatorId}`, payload, config).pipe(
        tap(data => data),
        catchError(this.handleError)
      );
  }

  postRole(payload) {
    const config = {
      headers: new HttpHeaders({
        'permissions': `['${this.policies.roleCreate}']`
      })
    }
    return this.http.post(`${this.apiSixURL}${this.commonURL}${postRoleMapping}`,payload,config).pipe(
    // return this.http.post(`${this.baseURL}${postRoleMapping}`,payload,config).pipe(//REMOVEAUTH
      // return this.http.put(this.baseURL + `/api/fiu/v1/aggregator/setDefault/${aggregatorId}`, payload, config).pipe(
        tap(data => data),
        catchError(this.handleError)
      );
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

}
