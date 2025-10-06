import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { tap, catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class DataRequestService {
  cubeUrl : string = environment.cubeUrl;
cubeAutToken : string = environment.cubeAuthorizationToken
  constructor(
    private http: HttpClient
  ) { }

  getDataRequestFromCube(queryParams){
    const configuration = {
      headers: new HttpHeaders({
        Authorization: this.cubeAutToken
      })
    }
    const requestOptions = {
      headers: configuration.headers,
      params: queryParams
    };
    return this.http.get(this.cubeUrl, requestOptions).pipe(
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
