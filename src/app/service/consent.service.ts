import { addComments, aggregator, attachment, attachments, branding, consentTrail, createConsent, defaultAggregators, deleteIssue, requestExcel, getAllIssue, getComments, getFiDataRequest, getIssue, masterTables, postAddRole, postRaiseTikcet, DashAggConsent, DashAggFiRequest, DashconsentBYFiType, DashConsentExpiry, DashconsentStatus, DashCustomerCount, DashFiRequestByFiType, DashFiRequestCount, getAllApperance, sendSMS, downloadExcel, RealmConfig, SchedulerCreate, SchedulerGetList, SchedulerPuase, SchedulerResume, AnalyticalReports, activeAggregators, tokenlessProductByID } from './../api-endpoints/api-endpoints';
import { Injectable } from '@angular/core';

import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { HttpClient, HttpContext, HttpHeaders } from '@angular/common/http';

import { environment } from 'src/environments/environment';
import { consents, consentsCount, fiDownloads, fiFetch, fiRequest, fiRequests, consentStatus, requestCount, fiDownloadsPdf, consentTypes, consentModes, purposeCodes, fiTypes, operators, aggregators, addUser, addRole, addProduct, getAllProductDetails, updateProduct, deleteProduct, draftProduct } from '../api-endpoints/api-endpoints';
import { CREATE_CONSENT } from '../Intercepteor/interceptor.interceptor';
import { CustomKeycloakService } from '../core/services/custom-keycloak.service';
// import axios from 'axios';

@Injectable({
  providedIn: 'root'
})
export class ConsentService {

  baseURL: string = environment.apiUrl;
  cubeAutToken: string = environment.cubeAuthorizationToken
  authURL: string = environment.authServerUrl;
  apiSixURL : string = environment.apiSixUrl;
  commonURL : string = environment.commonUrl;
  cubeURL: string = environment.cubeUrl;
  clientId = 'b2ca05bd-5ab8-4d9d-aebf-97ad67a168ad';
  realm: string;
  keycloakURL: string = environment.keycloakUrl;
  authServerUrl: string = environment.authServerUrl;
  token;
  appTheme: BehaviorSubject<string> = new BehaviorSubject<string>('');
  branding: BehaviorSubject<string> = new BehaviorSubject<string>('');
  isModalclose: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  subdomain: string;

  policies = {
    produtCreate: 'product:create',
    productRead: 'product:read',
    productDelete: 'product:delete',
    productUpdate: 'product:update',
    roleCreate: 'role:create',
    roleRead: 'role:read',
    roleDelete: 'role:delete',
    roleUpdate: 'role:update',
    groupCreate: 'group:create',
    groupRead: 'group:read',
    groupDelete: 'group:delete',
    groupUpdate: 'group:update',
    userCreate: 'user:create',
    userRead: 'user:read',
    userDelete: 'user:delete',
    userUpdate: 'user:update',
    appearanceRead: 'appearance:read',
    appearanceUpdate: 'appearance:update',
    consentCreate: 'consent:create',
    consentRead: 'consent:read',
    consentDelete: 'consent:delete',
    consentUpdate: 'consent:update',
    fiRequestCreate: 'fiRequest:create',
    fiRequestRead: 'fiRequest:read',
    fiRequestDelete: 'fiRequest:delete',
    fiRequestUpdate: 'fiRequest:update',
    homeRead: 'home:read',
    homeCreate: 'home:create',
  };

  constructor(
    private http: HttpClient,
    private customKeycloak: CustomKeycloakService
  ) {
    this.token = localStorage.getItem('token')
    this.realm = this.customKeycloak.getRealmFromDomain()
    console.log("consentServiceRealm", this.realm)
  }

  // getAllConsentData() : Observable<any>{
  //   const config = {

  //   }
  //   // return this.http.get(this.baseURL + `${group}?realm=${this.realm}`,configuration).pipe(
  //   //   tap(data => data),
  //   //   catchError(this.handleError)
  //   ); 
  // }

  // CONSENT GET API
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getAllConsents(): Observable<any> {
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['consent:read']`
      })
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${consents}`, configuration).pipe(
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${consents}`, configuration).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // getAllConsentsInfo(): Observable<any> {
  //   return this.http.get(this.baseURL + consents, config).pipe(
  //     tap(data => data),
  //     catchError(this.handleError)
  //   )
  // }

  // getConsentById(consentId): Observable<any> {
  //   return this.http.get(this.baseURL + consents + `/${consentId}`, config).pipe(
  //     tap(data => data),
  //     catchError(this.handleError)
  //   )
  // }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getConsentRequestById(consentId): Observable<any> {
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['consent:read']`
      })
    }
    // return this.http.get(this.baseURL + consents + `/${consentId}`, config).pipe(
      return this.http.get(`${this.apiSixURL}${this.commonURL}${consents}/${consentId}`, configuration).pipe(
    // return this.http.get(`${this.apiSixURL}/api/resource-server/home?targetPath=${consents}/${consentId}`, configuration).pipe( //REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getAllFIdata(): Observable<any> {

    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['fiRequest:read']`
      })
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${fiRequests}`, configuration).pipe(
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${fiRequests}`, configuration).pipe(//REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getIfRequestById(session_id): Observable<any> {
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['fiRequest:read']`
      })
    }
    // return this.http.get(this.baseURL + consents + `/${consentId}`, config).pipe(
      return this.http.get(`${this.apiSixURL}${this.commonURL}${getFiDataRequest}/${session_id}`, configuration).pipe(
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${getFiDataRequest}/${session_id}`, configuration).pipe(//REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // getAllDashboardFIdata(): Observable<any> {

  //   return this.http.get(this.baseURL + fiRequests, config).pipe(
  //     tap(data => data),
  //     catchError(this.handleError)
  //   )
  // }

  // getFIrequestByConsentId(consentId): Observable<any> {

  //   return this.http.get(this.baseURL + fiRequests +  `/${consentId}`, config).pipe(
  //     tap(data => data),
  //     catchError(this.handleError)
  //   )
  // }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  raiseFIrequest(consentHandle): Observable<any> {
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['fiRequest:create']`
      })
    }
    return this.http.post(`${this.apiSixURL}${this.commonURL}${fiRequest}/${consentHandle}`, {}, configuration).pipe(
    // return this.http.post(`${this.authURL}/api/resource-server/home?targetPath=${fiRequest}/${consentHandle}`, {}, configuration).pipe( //REMOVEAUTH
      // return this.http.post(this.baseURL + fiRequest + `/${consentHandle}`, config).pipe(
      tap(data => data),
      catchError(this.handleError)
    );
  }

  getConsentReqFromCube(queryParams) {
    const configuration = {
      headers: new HttpHeaders({
        Authorization: this.cubeAutToken
      })
    }
    const requestOptions = {
      headers: configuration.headers,
      params: queryParams
    };
    return this.http.get(this.cubeURL, requestOptions).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  checkConsentStatus(consentHandle): Observable<any> {
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['consent:read']`
      })
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${consentStatus}/${consentHandle}`, configuration).pipe(
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${consentStatus}/${consentHandle}`, configuration).pipe(//REMOVEAUTH
      // return this.http.get(this.baseURL + consentStatus + `/${consentHandle}`, config).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  fetchFI(session_id): Observable<any> {
    // const configuration = {
    //   headers: new HttpHeaders({
    //     'Authorization': `Bearer ${localStorage.getItem('token')}`,
    //     'permissions': `['home:read','home:create']`
    //   })
    // }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${fiFetch}/${session_id}`).pipe(
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${fiFetch}/${session_id}`).pipe( //REMOVEAUTH
      // return this.http.get(this.baseURL + fiFetch + `${session_id}`, config).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  downloadFI(session_id): Observable<any> {
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['csv:read']`
      })
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${fiDownloads}/${session_id}`, configuration).pipe(
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${fiDownloads}/${session_id}`, configuration).pipe( //REMOVEAUTH
      // return this.http.get(this.baseURL + fiDownloads + `${session_id}`, config).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  downloadPdfFI(session_id,body): Observable<any> {
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['pdf:read']`
      })
    }
    return this.http.post(`${this.apiSixURL}${this.commonURL}${fiDownloadsPdf}/${session_id}`,body, configuration).pipe(
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${fiDownloadsPdf}/${session_id}`, configuration).pipe( //REMOVEAUTH
      // return this.http.get(this.baseURL + fiDownloadsPdf + `${session_id}`, config).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  requestExcelFI(session_id): Observable<any> {
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['csv:read']`
      }),
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${requestExcel}/${session_id}`, configuration).pipe(
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${requestExcel}/${session_id}`, configuration).pipe(//REMOVEAUTH
      // return this.http.get(this.baseURL + fiDownloadsPdf + `${session_id}`, config).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  downloadExcelFI(session_id): Observable<any> {
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['csv:read']`
      }),
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${downloadExcel}/${session_id}`, configuration).pipe(
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${downloadExcel}/${session_id}`, configuration).pipe(//REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    )
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  postBranding(payload): Observable<any> {
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['appearance:update']`
      })
    }
    return this.http.post(`${this.apiSixURL}${this.commonURL}${branding}`, payload, configuration).pipe(
    // return this.http.post(`${this.authURL}/api/resource-server/home?targetPath=${branding}`, payload, configuration).pipe(//REMOVEAUTH
      // return this.http.post(this.baseURL + branding, payload, config).pipe(
      tap(data => data),
      catchError(this.handleError)
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getUpdateBranding(): Observable<any> {
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['home:read']`
      })
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${branding}`, configuration).pipe(
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${branding}`, configuration).pipe( //REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  putBranding(payload): Observable<any> {
    // const configuration = {
    //   headers: new HttpHeaders({
    //     'Authorization': `Bearer ${localStorage.getItem('token')}`,
    //     'permissions': `['home:read','home:create']`
    //   })
    // }
    return this.http.put(`${this.apiSixURL}${this.commonURL}${branding}`, payload,).pipe(
    // return this.http.put(`${this.authURL}/api/resource-server/home?targetPath=${branding}`, payload,).pipe(//REMOVEAUTH
      // return this.http.put(this.baseURL + branding, payload, config).pipe(
      tap(data => data),
      catchError(this.handleError)
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getConsentsCount(): Observable<any> {
    // const configuration = {
    //   headers: new HttpHeaders({
    //     'Authorization': `Bearer ${localStorage.getItem('token')}`,
    //     'permissions': `['home:read','home:create']`
    //   })
    // }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${consentsCount}`).pipe(
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${consentsCount}`).pipe( //REMOVEAUTH
      // return this.http.get(this.baseURL + consentsCount, config).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getRequestCount(): Observable<any> {
    // const configuration = {
    //   headers: new HttpHeaders({
    //     'Authorization': `Bearer ${localStorage.getItem('token')}`,
    //     'permissions': `['home:read','home:create']`
    //   })
    // }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${requestCount}`).pipe(
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${requestCount}`).pipe( //REMOVEAUTH
      
      // return this.http.get(this.baseURL + requestCount, config).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getAllUser(): Observable<any> {
    // const configs = {
    //   headers: new HttpHeaders({
    //     'Authorization': `Bearer ${localStorage.getItem('token')}`
    //   })
    // }
    return this.http.get(`${this.keycloakURL}/admin/realms/${this.realm}/users`).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  getUserById(userId) {
    // const configs = {
    //   headers: new HttpHeaders({
    //     'Authorization': `Bearer ${localStorage.getItem('token')}`
    //   })
    // }
    return this.http.get(`${this.keycloakURL}/admin/realms/${this.realm}/users/${userId}`).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  getGroupByUserById(userId) {
    // const configs = {
    //   headers: new HttpHeaders({
    //     'Authorization': `Bearer ${localStorage.getItem('token')}`
    //   })
    // }
    return this.http.get(`${this.keycloakURL}/admin/realms/${this.realm}/users/${userId}/groups`).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  deleteGroupFromUser(userId, groupId) {
    // const configs = {
    //   headers: new HttpHeaders({
    //     'Authorization': `Bearer ${localStorage.getItem('token')}`
    //   })
    // }
    return this.http.delete(`${this.keycloakURL}/admin/realms/${this.realm}/users/${userId}/groups/${groupId}`).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  addUser(payload): Observable<any> {
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['${this.policies.userCreate}']`
      })
    }
    return this.http.post(`${this.apiSixURL}${this.commonURL}${addUser}`, payload, configuration).pipe(
    // return this.http.post(`${this.authURL}/api/resource-server/home?targetPath=${addUser}`, payload, configuration).pipe(//REMOVEAUTH
      // return this.http.post(this.baseURL + addUser, payload, configuration).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  addRole(userRealm, payload): Observable<any> {
    // const configuration = {
    //   headers: new HttpHeaders({
    //     'Authorization': `Bearer ${localStorage.getItem('token')}`,
    //     'permissions': `['home:read','home:create']`
    //   })
    // }
    return this.http.post(`${this.apiSixURL}${this.commonURL}${addRole}/${userRealm}/${this.clientId}`, payload).pipe(
    // return this.http.post(`${this.authURL}/api/resource-server/home?targetPath=${addRole}/${userRealm}/${this.clientId}`, payload).pipe(//REMOVEAUTH
      // return this.http.post(this.baseURL + addRole + `/${userRealm}` + '/' + `${this.clientId}`, payload, config).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  getRoleById(roleId) {
    // const configs = {
    //   headers: new HttpHeaders({
    //     'Authorization': `Bearer ${localStorage.getItem('token')}`
    //   })
    // }
    // return this.http.get(`${this.keycloakURL}/admin/realms/${this.realm}/roles/${roleId}`).pipe(
    //   tap(data => data),
    //   catchError(this.handleError)
    // )
    // return this.http.get(`${this.keycloakURL}/admin/realms/${this.realm}/roles-by-id/${roleId}`).pipe(
    //   tap(data => data),
    //   catchError(this.handleError)
    // )
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['${this.policies.roleRead}']`
      })
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${postAddRole}/${roleId}`,configuration).pipe(
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${postAddRole}/${roleId}`,configuration).pipe(//REMOVEAUTH
      // return this.http.post(this.baseURL + addRole + `/${userRealm}` + '/' + `${this.clientId}`, payload, config).pipe(
        tap(data => data),
        catchError(this.handleError)
      )
  }

  putRoleById(payload, roleId) {
    return this.http.put(`${this.keycloakURL}/admin/realms/${this.realm}/roles-by-id/${roleId}`, payload).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // getAllRole(userRealm) {
  //   const configuration = {
  //     headers: new HttpHeaders({
  //       'Authorization': `Bearer ${localStorage.getItem('token')}`,
  //       'permissions': `['home:read','home:create']`
  //     })
  //   }
  //   return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${getAllRoles}/${userRealm}/${this.clientId}`, config).pipe(
  //     // return this.http.get(this.baseURL + getAllRoles + `/${userRealm}` + '/' + `${this.clientId}`, configs).pipe(
  //     tap(data => data),
  //     catchError(this.handleError)
  //   )
  // }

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

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getAllConsentTypes(): Observable<any> {
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['${this.policies.homeRead}']`
      })
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${consentTypes}`, configuration).pipe(
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${consentTypes}`, configuration).pipe( //AUTHREMOVE
      // return this.http.get(this.baseURL + consentTypes, config).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getAllConsentModes(): Observable<any> {
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['${this.policies.homeRead}']`
      })
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${consentModes}`, configuration).pipe(
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${consentModes}`, configuration).pipe(//REMOVEAUTH
      // return this.http.get(this.baseURL + consentModes, config).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getAllPurposeCodes(): Observable<any> {
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['${this.policies.homeRead}']`
      })
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${purposeCodes}`, configuration).pipe(
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${purposeCodes}`, configuration).pipe( //REMOVEAUTH
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${purposeCodes}`, configuration).pipe(//REMOVEAUTHE
      // return this.http.get(this.baseURL + purposeCodes, configuration).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getAllFiTypes(): Observable<any> {
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['${this.policies.homeRead}']`
      })
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${fiTypes}`, configuration).pipe(
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${fiTypes}`, configuration).pipe(//REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    )
    // return this.http.get(this.baseURL + fiTypes, config).pipe(
    //   tap(data => data),
    //   catchError(this.handleError)
    // )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getAllOperatorTypes(): Observable<any> {
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['${this.policies.homeRead}']`
      })
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${operators}`, configuration).pipe(
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${operators}`, configuration).pipe(//REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    )
    // return this.http.get(this.baseURL + operators, config).pipe(
    //   tap(data => data),
    //   catchError(this.handleError)
    // )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getAllAggregators(): Observable<any> {
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['${this.policies.homeRead}']`
      })
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${aggregators}`, configuration).pipe(
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${aggregators}`, configuration).pipe( //REMOVEAUTH
      // return this.http.get(this.baseURL + aggregators, config).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getActiveAggregators(): Observable<any> {
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['${this.policies.homeRead}']`
      })
    }    
    return this.http.get(`${this.apiSixURL}${this.commonURL}${activeAggregators}`, configuration).pipe( 
    // return this.http.get(`${this.authURL}${activeAggregators}`, configuration).pipe( //REMOVEAUTH
      // return this.http.get(this.baseURL + aggregators, config).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getAggregator(id): Observable<any> {
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['${this.policies.homeRead}']`
      })
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${aggregator}/${id}`, configuration).pipe(
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${aggregator}/${id}`, configuration).pipe(//REMOVEAUTH
      // return this.http.get(this.baseURL + aggregators, config).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  updateAggregator(id, updatedData): Observable<any> {
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['${this.policies.homeRead}']`
      })
    }
    return this.http.put(`${this.apiSixURL}${this.commonURL}${aggregator}/${id}`, updatedData, configuration).pipe(
    // return this.http.put(`${this.authURL}/api/resource-server/home?targetPath=${aggregator}/${id}`, updatedData, configuration).pipe(//REMOVEAUTH
      // return this.http.get(this.baseURL + aggregators, config).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  addProduct(payload): Observable<any> {
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['${this.policies.produtCreate}']`
      })
    }
    // return this.http.post(this.baseURL + addProduct, payload, config).pipe(
      return this.http.post(`${this.apiSixURL}${this.commonURL}${addProduct}`, payload, configuration).pipe(
    // return this.http.post(`${this.authURL}/api/resource-server/home?targetPath=${addProduct}`, payload, configuration).pipe(//REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  draftProduct(payload): Observable<any> {
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['${this.policies.produtCreate}']`
      })
    }
    // return this.http.post(this.baseURL + draftProduct, payload, config).pipe(
      return this.http.post(`${this.apiSixURL}${this.commonURL}${draftProduct}`, payload, configuration).pipe(
    // return this.http.post(`${this.authURL}/api/resource-server/home?targetPath=${draftProduct}`, payload, configuration).pipe(//REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getAllProductDetails(): Observable<any> {
    const configuration = {
      headers: new HttpHeaders({
        // 'permissions': `['${this.policies.productRead}']`
        'Content-Type' :'application/json'
      })
    }
  //   const result =  axios.get(`${this.apiSixURL}${this.commonURL}${getAllProductDetails}`,)
  //     .then(response => response.data) 
  //     .catch(error => {
  //       console.error('Error fetching posts:', error);
  //       throw error; // Re-throw the error for further handling if needed
  //     });
  // console.log("apisix result",result);
  
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${getAllProductDetails}`, configuration).pipe(//REMOVEAUTH
      return this.http.get(`${this.apiSixURL}${this.commonURL}${getAllProductDetails}`,configuration).pipe(  
    // return this.http.get(this.baseURL + getAllProductDetails, config).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getProductDetailsById(product_id): Observable<any> {
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['${this.policies.productRead}']`
      })
    }    
    return this.http.get(`${this.apiSixURL}${this.commonURL}${getAllProductDetails}/${product_id}`, configuration).pipe(
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${getAllProductDetails}/${product_id}`, configuration).pipe(//REMOVEAUTH
      // return this.http.get(this.baseURL + getProductDetailsById + `/${product_id}`, config).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getProductDetailsByIdTokenless(product_id): Observable<any> {
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['${this.policies.productRead}']`
      })
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${tokenlessProductByID}/${product_id}`, configuration).pipe( 
    // return this.http.get(`${this.authURL}${tokenlessProductByID}/${product_id}`, configuration).pipe( //REMOVEAUTH
      // return this.http.get(this.baseURL + getProductDetailsById + `/${product_id}`, config).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  updateProduct(payload, product_id): Observable<any> {
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['${this.policies.productUpdate}']`
      })
    }
    return this.http.put(`${this.apiSixURL}${this.commonURL}${updateProduct}/${product_id}`, payload, configuration).pipe(
    // return this.http.put(`${this.authURL}/api/resource-server/home?targetPath=${updateProduct}/${product_id}`, payload, configuration).pipe(//REMOVEAUTH
      // return this.http.put(this.baseURL + updateProduct + `/${product_id}`, payload, config).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  deleteProduct(product_id): Observable<any> {
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['${this.policies.productDelete}']`
      })
    }
    return this.http.delete(`${this.apiSixURL}${this.commonURL}${deleteProduct}/${product_id}`, configuration).pipe(
    // return this.http.delete(`${this.authURL}/api/resource-server/home?targetPath=${deleteProduct}/${product_id}`, configuration).pipe(//REMOVEAUTH
      // return this.http.delete(this.baseURL + deleteProduct + `/${product_id}`, config).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // postGenerateSession(product_id, payload): Observable<any> {
  //   const config = {
  //     headers: new HttpHeaders({
  //       'product_id': product_id ? product_id : '',
  //       'permissions': `['consent:create']`
  //     })
  //   }
  //   return this.http.post(`${this.authServerUrl}/api/fiu/v1/${this.realm}/session`, payload, config).pipe(
  //     tap(data => data),
  //     catchError(this.handleError)
  //   )
  // }


  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  raiseTicket(payload): Observable<any> {
    // const configuration = {
    //   headers: new HttpHeaders({
    //     'Authorization': `Bearer ${localStorage.getItem('token')}`,
    //     'permissions': `['home:read','home:create']`
    //   })
    // }
    return this.http.post(`${this.apiSixURL}${this.commonURL}${postRaiseTikcet}`, payload).pipe(
    // return this.http.post(`${this.authURL}/api/resource-server/home?targetPath=${postRaiseTikcet}`, payload).pipe(//REMOVEAUTH
      // return this.http.post(this.baseURL + addUser, payload, configuration).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  addComments(payload, ticketId): Observable<any> {
    // const configuration = {
    //   headers: new HttpHeaders({
    //     'Authorization': `Bearer ${localStorage.getItem('token')}`,
    //     'permissions': `['home:read','home:create']`
    //   })
    // }
    return this.http.post(`${environment.serviceManagement}${addComments}` + `/${ticketId}`, payload).pipe( //need to chnage
      // return this.http.post(this.baseURL + addUser, payload, configuration).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getCommentsById(ticketId): Observable<any> {
    // const configuration = {
    //   headers: new HttpHeaders({
    //     'Authorization': `Bearer ${localStorage.getItem('token')}`,
    //     'permissions': `['home:read','home:create']`
    //   })
    // }
    return this.http.get(`${environment.serviceManagement}${getComments}` + `/${ticketId}`).pipe( //need to chnage
      // return this.http.post(this.baseURL + addUser, payload, configuration).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getIssueById(ticketId): Observable<any> {
    // const configuration = {
    //   headers: new HttpHeaders({
    //     'Authorization': `Bearer ${localStorage.getItem('token')}`,
    //     'permissions': `['home:read','home:create']`
    //   })
    // }
    return this.http.get(`${environment.serviceManagement}${getIssue}` + `/${ticketId}`).pipe( //need to chnage
      // return this.http.post(this.baseURL + addUser, payload, configuration).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  deleteIssueById(ticketId): Observable<any> {
    // const configuration = {
    //   headers: new HttpHeaders({
    //     'Authorization': `Bearer ${localStorage.getItem('token')}`,
    //     'permissions': `['home:read','home:create']`
    //   })
    // }
    return this.http.delete(`${environment.serviceManagement}${deleteIssue}` + `/${ticketId}`).pipe( //need to chnage
      // return this.http.post(this.baseURL + addUser, payload, configuration).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getAllIssues(queryParams): Observable<any> {
    // const configuration = {
    //   headers: new HttpHeaders({
    //     'Authorization': `Bearer ${localStorage.getItem('token')}`,
    //     'permissions': `['home:read','home:create']`
    //   })
    // }
    const requestOptions = {
      params: queryParams
    };
    return this.http.get(`${environment.serviceManagement}${getAllIssue}`, requestOptions).pipe( //need to chnage
      // return this.http.post(this.baseURL + addUser, payload, configuration).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  addSupportAttachment(payload, ticketId) {
    return this.http.post(`${environment.serviceManagement}${attachment}` + `/${ticketId}`, payload).pipe( //need to chnage
      // return this.http.post(this.baseURL + addUser, payload, configuration).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  getAttachments(ticketId) {
    return this.http.get(`${environment.serviceManagement}${attachments}` + `/${ticketId}`).pipe( //need to chnage
      // return this.http.post(this.baseURL + addUser, payload, configuration).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  deleteAttachmentById(ticketId): Observable<any> {
    // const configuration = {
    //   headers: new HttpHeaders({
    //     'Authorization': `Bearer ${localStorage.getItem('token')}`,
    //     'permissions': `['home:read','home:create']`
    //   })
    // }
    return this.http.delete(`${environment.serviceManagement}${attachment}` + `/${ticketId}`).pipe( //need to chnage
      // return this.http.post(this.baseURL + addUser, payload, configuration).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getDefaultAggregatorURL(): Observable<any> {
    // const configuration = {
    //   headers: new HttpHeaders({
    //     'Authorization': `Bearer ${localStorage.getItem('token')}`,
    //     'permissions': `['home:read','home:create']`
    //   })
    // }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${defaultAggregators}`).pipe( 
    // return this.http.get(`${this.authURL}${defaultAggregators}`).pipe( //REMOVEAUTH
      // return this.http.get(this.baseURL + consentModes, config).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  createConsent(sessionId: string, correlationId: string, payload): Observable<any> {
    const isConsentCheck = true;
    // let config = {
    //   headers: new HttpHeaders({
    //     'Authorization': `Bearer ${localStorage.getItem('token')}`,
    //     'x-correlation-id': `${localStorage.getItem('correlationid')}`,
    //     'sessionid': `${localStorage.getItem('sessionid')}`
    //   })
    // }
    return this.http.post(`${this.apiSixURL}${this.commonURL}${createConsent}`, payload, {
    // return this.http.post(this.authURL + `/api/resource-server/home?targetPath=${createConsent}`, payload, { //REMOVEAUTH
      context: new HttpContext().set(CREATE_CONSENT, isConsentCheck)
    }).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getAllMasterDetails(): Observable<any> {
    return this.http.get(`${this.apiSixURL}${this.commonURL}${masterTables}`).pipe( 
    // return this.http.get(`${this.authURL}${masterTables}`).pipe( //REMOVEAUTH
      // return this.http.get(this.baseURL + consentModes, config).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  dateFilterComparator(filterLocalDateAtMidnight: Date, cellValue: string): number {
    const filterDate = filterLocalDateAtMidnight.toISOString().split('T')[0] + 'T00:00:00.000';
    const cellDate = new Date(cellValue).toISOString().split('T')[0] + 'T00:00:00.000';

    if (filterDate === cellDate) {
      return 0;
    } else {
      return 1;
    }
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getConsentTrail(correlation_Id): Observable<any> {
    console.log("---- getConsentTrail", correlation_Id);
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['home:read']`
      })
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${consentTrail}/${correlation_Id}`, configuration).pipe(
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${consentTrail}/${correlation_Id}`, configuration).pipe(//REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getConsentStatus(queryParam): Observable<any> {
    const headers = {
      headers: new HttpHeaders({
        'permissions': `['home:read']`
      })
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${DashconsentStatus}?group=${queryParam}`, headers).pipe(
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${DashconsentStatus}?group=${queryParam}`, headers).pipe(//REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getFiRequestByFiType(queryParam) : Observable<any>{
    const headers = {
      headers: new HttpHeaders({
        'permissions': `['home:read']`
      })
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${DashFiRequestByFiType}?group=${queryParam}`, headers).pipe(
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${DashFiRequestByFiType}?group=${queryParam}`, headers).pipe(//REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getConsentByFiType(queryParam) : Observable<any>{
    const headers = {
      headers: new HttpHeaders({
        'permissions': `['home:read']`
      })
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${DashconsentBYFiType}?group=${queryParam}`, headers).pipe(
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${DashconsentBYFiType}?group=${queryParam}`, headers).pipe(//REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getAggBasedOnFIRequest(queryParam) : Observable<any>{
    const heders = {
      headers: new HttpHeaders({
        'permissions': `['home:read']`
      })
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${DashAggFiRequest}?group=${queryParam}`, heders).pipe(
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${DashAggFiRequest}?group=${queryParam}`, heders).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getAggBasedOnConsent(queryParam) : Observable<any>{
    const headers = {
      headers: new HttpHeaders({
        'permissions': `['home:read']`
      })
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${DashAggConsent}?group=${queryParam}`, headers).pipe(
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${DashAggConsent}?group=${queryParam}`, headers).pipe(//REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getCustomerCount(queryParam) : Observable<any> {
    const headers = {
      headers: new HttpHeaders({
        'permissions': `['home:read']`
      })
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${DashCustomerCount}?group=${queryParam}`, headers).pipe(
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${DashCustomerCount}?group=${queryParam}`, headers).pipe(//REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getConsentExpirey(queryParam) : Observable<any>{
   
    const headers = {
      headers: new HttpHeaders({
        'permissions': `['home:read']`
      })
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${DashConsentExpiry}?group=${queryParam}`, headers).pipe(
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${DashConsentExpiry}?group=${queryParam}`, headers).pipe(//REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getFiRequestCount (queryParam) : Observable<any>{
    const headers = {
      headers: new HttpHeaders({
        'permissions': `['home:read']`
      })
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${DashFiRequestCount}?group=${queryParam}`, headers).pipe(
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${DashFiRequestCount}?group=${queryParam}`, headers).pipe(//REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    )
  }

  //EmailSupport
  sendSupportEmail(payload) {
    return this.http.post(`${environment.serviceManagement}${attachment}`, payload).pipe( //need to chnage
      // return this.http.post(this.baseURL + addUser, payload, configuration).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  //Appeerance API
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getApperanceList () : Observable<any>{
    const headers = {
      headers: new HttpHeaders({
        'permissions': `['home:read']`
      })
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${getAllApperance}`, headers).pipe(
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${getAllApperance}`, headers).pipe(//REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getAppearanceByGroup (queryParam) : Observable<any>{
    const headers = {
      headers: new HttpHeaders({
        'permissions': `['home:read']`
      })
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${branding}?group=${queryParam}`, headers).pipe(
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${branding}?group=${queryParam}`, headers).pipe(//REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  postAppearanceByGroup (queryParam,body) : Observable<any>{
    const headers = {
      headers: new HttpHeaders({
        'permissions': `['home:read']`
      })
    }
    return this.http.post(`${this.apiSixURL}${this.commonURL}${branding}?group=${queryParam}`,body, headers).pipe(
    // return this.http.post(`${this.authURL}/api/resource-server/home?targetPath=${branding}?group=${queryParam}`,body, headers).pipe(//REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  updateAppearance (id,body,queryParam) : Observable<any>{
    const headers = {
      headers: new HttpHeaders({
        'permissions': `['home:read']`
      })
    }
    return this.http.put(`${this.apiSixURL}${this.commonURL}${branding}/${id}?group=${queryParam}`,body, headers).pipe(
    // return this.http.put(`${this.authURL}/api/resource-server/home?targetPath=${branding}/${id}?group=${queryParam}`,body, headers).pipe(//REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  deleteAppearance (id) : Observable<any>{
    const headers = {
      headers: new HttpHeaders({
        'permissions': `['home:read']`
      })
    }
    return this.http.delete(`${this.apiSixURL}${this.commonURL}${branding}/${id}`, headers).pipe(
    // return this.http.delete(`${this.authURL}/api/resource-server/home?targetPath=${branding}/${id}`, headers).pipe(//REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    )
  }
  
  setValue(value: boolean) {
    this.isModalclose.next(value);
  }

  getValue() {
    return this.isModalclose.asObservable();
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  createScheduler(body): Observable<any> {
    const headers = {
      headers: new HttpHeaders({
        'permissions': `['scheduler:create']`
      })
    }
    return this.http.post(`${this.apiSixURL}${this.commonURL}${SchedulerCreate}`,body,headers).pipe(
    // return this.http.post(`${this.authURL}/api/resource-server/home?targetPath=${SchedulerCreate}`,body,headers).pipe(//REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getScheduler(consentHandle): Observable<any> {
    const headers = {
      headers: new HttpHeaders({
        'permissions': `['scheduler:read']`
      })
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${SchedulerGetList}/${consentHandle}`,headers).pipe(
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${SchedulerGetList}/${consentHandle}`,headers).pipe(//REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    )
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  pauseScheduler(queueName): Observable<any> {
    const headers = {
      headers: new HttpHeaders({
        'permissions': `['scheduler:update']`
      })
    }
    return this.http.post(`${this.apiSixURL}${this.commonURL}${SchedulerPuase}/${queueName}/pause`,{},headers).pipe(
    // return this.http.post(`${this.authURL}/api/resource-server/home?targetPath=${SchedulerPuase}/${queueName}/pause`,{},headers).pipe(//REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    )
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  resumeScheduler(queueName): Observable<any> {
    const headers = {
      headers: new HttpHeaders({
        'permissions': `['scheduler:update']`
      })
    }
    return this.http.post(`${this.apiSixURL}${this.commonURL}${SchedulerResume}/${queueName}/resume`,{},headers).pipe(
    // return this.http.post(`${this.authURL}/api/resource-server/home?targetPath=${SchedulerResume}/${queueName}/resume`,{},headers).pipe(//REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    )
  }
  getAnalyticalReportById(consentHandle:string){
    const headers = {
      headers: new HttpHeaders({
        'permissions': `['home:read']`
      })
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${AnalyticalReports}/${consentHandle}`,headers).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }
  getAnalyticalReport(){
    const headers = {
      headers: new HttpHeaders({
        'permissions': `['home:read']`
      })
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${AnalyticalReports}`,headers).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  postSMS (body) : Observable<any>{
    const headers = {
      headers: new HttpHeaders({
        'permissions': `['sms:create']`
      })
    }
    return this.http.post(`${this.apiSixURL}${this.commonURL}${sendSMS}`,body, headers).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  getRealmConfig(){
    console.log("this.realm :",this.realm);
    
    const headers = {
      headers: new HttpHeaders({
        'permissions': `['home:read']`
      })
    }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${RealmConfig}/${this.realm}`,headers).pipe(
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${RealmConfig}/${this.realm}`,headers).pipe(//REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    )
  } 

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  putRealmConfig(payload:any){
    const headers = {
      headers: new HttpHeaders({
        'permissions': `['home:read']`
      })
    }
    return this.http.put(`${this.apiSixURL}${this.commonURL}${RealmConfig}/${this.realm}`,payload,headers).pipe(
    // return this.http.put(`${this.authURL}/api/resource-server/home?targetPath=${RealmConfig}/${this.realm}`,payload,headers).pipe( //REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    )
  } 

   // eslint-disable-next-line @typescript-eslint/no-explicit-any
   getConsentDataPagination(payload:any){
    const headers = {
      headers: new HttpHeaders({
        'permissions': `['consent:read']`
      })
    }
    return this.http.put(`${this.apiSixURL}${this.commonURL}${consents}?page=`,payload,headers).pipe(
    // return this.http.put(`${this.authURL}/api/resource-server/home?targetPath=${RealmConfig}/${this.realm}`,payload,headers).pipe( //REMOVEAUTH
      tap(data => data),
      catchError(this.handleError)
    )
  } 
}
