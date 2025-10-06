import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { configuration } from '../api-endpoints/api-endpoints';


@Injectable({
  providedIn: 'root'
})
export class ConfigurationService {

  authURL: string = environment.authServerUrl;
  apiSixURL : string = environment.apiSixUrl;
  commonURL : String = environment.commonUrl;
  clientId  = 'b2ca05bd-5ab8-4d9d-aebf-97ad67a168ad';

  constructor(
    private http: HttpClient
  ) { }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getConfiguration(): Observable<any> {
    // const config = {
    //   headers: new HttpHeaders({
    //     'Authorization': `Bearer ${localStorage.getItem('token')}`,
    //     'permissions': `['home:read','home:create']`
    //   })
    // }
    return this.http.get(`${this.apiSixURL}${this.commonURL}${configuration}`).pipe(
    // return this.http.get(`${this.authURL}/api/resource-server/home?targetPath=${configuration}`).pipe(//REMOVEAUTH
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
