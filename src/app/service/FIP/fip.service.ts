import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { environment } from 'src/environments/environment';
import { tap, catchError } from 'rxjs/operators';
import { throwError } from 'rxjs/internal/observable/throwError';
import { consents, consentsCount, getSingleLinkedAccounts, linkedAccounts, reportsCount } from 'src/app/api-endpoints/fip-api-endpoints/fip-api-endpoints';
import { CustomKeycloakService } from 'src/app/core/services/custom-keycloak.service';

@Injectable({
  providedIn: 'root'
})
export class FipService {

  baseURL: string = environment.fipApiUrl;
  clientId  = 'b2ca05bd-5ab8-4d9d-aebf-97ad67a168ad';
  realm: string = '';
  keycloakURL: string = environment.keycloakUrl;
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
    fiRequestCreate:'fiRequest:create',
    fiRequestRead:'fiRequest:read',
    fiRequestDelete:'fiRequest:delete',
    fiRequestUpdate:'fiRequest:update',
    homeRead:'home:read',
    homeCreate:'home:create'
  };
  constructor(
    private http: HttpClient,
    private customKeycloak:CustomKeycloakService
  ) {
    this.realm = this.customKeycloak.getRealmFromDomain()
   }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getFipConsentRequestById(consentId): Observable<any> {
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['${this.policies.consentRead}','${this.policies.consentCreate}']`
      })
    }
    return this.http.get(this.baseURL + consents + `/${consentId}`,configuration).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getFipConsentsCount(): Observable<any> {
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['${this.policies.consentRead}','${this.policies.consentCreate}']`
      })
    }
    return this.http.get(this.baseURL + consentsCount,configuration).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getFipFiRequestCount(): Observable<any> {
    const configuration = {
      headers: new HttpHeaders({
        'permissions': `['${this.policies.fiRequestRead}','${this.policies.fiRequestCreate}']`
      })
    }
    return this.http.get(this.baseURL + reportsCount,configuration).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getFipLinkedAccount(): Observable<any> {
    const configuration = {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
        'permissions': `['home:read']`
      })
    }

    return this.http.get(this.baseURL + linkedAccounts, configuration).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
  }

  getAccountsById(accRefNumber) {
    // const configs = {
    //   headers: new HttpHeaders({
    //     'Authorization': `Bearer ${localStorage.getItem('token')}`
    //   })
    // }
    return this.http.get(this.baseURL + getSingleLinkedAccounts + `/${accRefNumber}`).pipe(
      tap(data => data),
      catchError(this.handleError)
    )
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
