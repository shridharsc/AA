import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpContextToken
} from '@angular/common/http';
import { Observable, catchError, from, switchMap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { CustomKeycloakService } from '../core/services/custom-keycloak.service';
import { v4 as uuidv4 } from 'uuid';

export const CREATE_CONSENT = new HttpContextToken(() => false);

@Injectable()
export class InterceptorInterceptor implements HttpInterceptor {
  // sharedData: any = {};
  constructor(private customKeycloakService: CustomKeycloakService,
    // private sharedDataService: DataSharingService
    ) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    // this.sharedDataService.sharedData$.subscribe(data => {
    //   this.sharedData = data;
    // });
    // console.log("sharedData--->",this.sharedData);
    // console.log("shareddata----->",this.sharedData,localStorage.getItem('correlationid'));

    console.log("request--->",request)
    const parsedUrl = new URL(request.url);
    const baseUrl = `${parsedUrl.origin}`;
    const keycloak = new URL(environment.keycloakUrl)
    const keyCloakBaseUrl = `${keycloak.origin}`;
    const authServerUrl = new URL(environment.authServerUrl)
    const authURL = `${authServerUrl.origin}`;

    const apiSixServerURL = new URL(environment.apiSixUrl);
    const apisixURL = `${apiSixServerURL.origin}`;
    const serviceMaangement = new URL(environment.serviceManagement)
    const serviceManage = `${serviceMaangement.origin}`;
    const currentDate = new Date();
    const currentTimeInSeconds = Math.floor(currentDate.getTime() / 1000);
    const tokenExp = JSON.parse(localStorage.getItem('tokenExp'));
    const refreshTokenExp = JSON.parse(localStorage.getItem('refreshTokenExp'));
    // const consentListApi = ['/consentModes', '/consentTypes', '/consents', '/consentStatus'];
    console.log("currentDate",currentDate)
    console.log("currentTimeInSeconds",currentTimeInSeconds)
    console.log("tokenExp",tokenExp)
    console.log("refreshTokenExp",refreshTokenExp)
    console.log("baseUrl",baseUrl)
    console.log("keyCloakBaseUrl",keyCloakBaseUrl)
    console.log("authURL",authURL)
    console.log("apisixURL",apisixURL);
    
    console.log("serviceManage",serviceManage)
    console.log("token before ex",localStorage.getItem('token'))
    console.log("currentTimeInSeconds >= tokenExp && currentTimeInSeconds <= refreshTokenExp",currentTimeInSeconds >= tokenExp && currentTimeInSeconds <= refreshTokenExp)
    if(currentTimeInSeconds >= tokenExp && currentTimeInSeconds <= refreshTokenExp) {
      // const found = consentListApi.find(api => request.url.includes(api));
      console.log("iffff---->")
      return from(this.customKeycloakService.checkToken()).pipe(
        switchMap((res) => {
          console.log("res---->",res)
          if(request.url.includes(environment.cubeUrl)) {    // cube api httpheader
            console.log("cube api")
              const reqCopy = request.clone({
                setHeaders: {
                  'Authorization': environment.cubeAuthorizationToken,
                }
                });
              return next.handle(reqCopy);
          }else if(baseUrl === keyCloakBaseUrl) {   // keycloak api httpheader
            console.log("keycloak api")
            const reqCopy = request.clone({
              setHeaders: {
                'Authorization': `Bearer ${res}`,
              }
              });
            return next.handle(reqCopy);
          }else if(baseUrl === apisixURL && request.url.includes('/session') && !request.url.includes('/fi/request/session')) {   // session api httpheader
          // }else if(baseUrl === authURL && request.url.includes('/session') && !request.url.includes('/fi/request/session')) {   // session api httpheader //REMOVEAUTH
            console.log("session api")
            console.log(" uuidv4() --->", uuidv4());

            const reqCopy = request.clone({
              setHeaders: {
                // 'permissions': `['consent:create']`,
                'x-correlation-id': uuidv4(),
               
              }
              });
            return next.handle(reqCopy);
          }else if(baseUrl === serviceManage && request.url.includes('/createIssue')){  // support api httpheader
              console.log("support api")
              const reqCopy = request.clone({});
              return next.handle(reqCopy);
            }else if(baseUrl === apisixURL && request.context.get(CREATE_CONSENT) === true) {
          // }else if(baseUrl === authURL && request.context.get(CREATE_CONSENT) === true) {//REMOVEAUTH
            // console.log("shareddata----->",this.sharedData,localStorage.getItem('correlationid'));
                const reqCopy = request.clone({
                  setHeaders: {
                    'Authorization': `Bearer ${res}`,
                    // 'x-correlation-id': `${localStorage.getItem('correlationid')}`,//<---
                    'x-correlation-id': uuidv4(),
                    // 'sessionid': `${localStorage.getItem('sessionid')}`, //<---
                    // 'sessionid': this.sharedData?.correlationid,
                    'permissions': `['consent:create']`,
                    // 'group':`${localStorage.getItem('group')}`, //<---
                    // 'group':this.sharedData?.group,
                    'redirecturl': `${environment.redirectUrl}success`
                  }
              });
                return next.handle(reqCopy);
          }else {
            console.log("else")
              const reqCopy = request.clone({
                setHeaders: {
                  'Authorization': `Bearer ${res}`,
                  // 'permissions': `['home:read','home:create']`
                }
                 });
              return next.handle(reqCopy);
          }
        }),
        catchError((error) => throwError(error))
      );
    }else {
      console.log("request.context.get(CREATE_CONSENT)",request.context.get(CREATE_CONSENT))
      // const found = consentListApi.find(api => request.url.includes(api));
      if(request.url.includes(environment.cubeUrl)) {    // cube api httpheader
        console.log("cube api")
          const reqCopy = request.clone({
            setHeaders: {
              'Authorization': environment.cubeAuthorizationToken,
            }
            });
          return next.handle(reqCopy);
      }else if(baseUrl === keyCloakBaseUrl) {   // keycloak api httpheader
        console.log("keycloak api")
        const reqCopy = request.clone({
          setHeaders: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
          }
          });
        return next.handle(reqCopy);
      }else if(baseUrl === apisixURL && request.url.includes('/session') && !request.url.includes('/fi/request/session')) {   // session api httpheader
      // }else if(baseUrl === authURL && request.url.includes('/session') && !request.url.includes('/fi/request/session')) {   // session api httpheader //REMOVEAUTH
        console.log("session api")
        console.log(" uuidv4() --->", uuidv4());
        const reqCopy = request.clone({
          setHeaders: {
            // 'x-correlation-id': '36ff9c66-4fd0-4c26-a260-1268b27548fd',
            'x-correlation-id': uuidv4(),
           
          }
          });
        return next.handle(reqCopy);
      }else if(baseUrl === serviceManage && request.url.includes('/createIssue')){  // support api httpheader
          console.log("support api")
          const reqCopy = request.clone({});
          return next.handle(reqCopy);
        }else if(baseUrl === apisixURL && request.context.get(CREATE_CONSENT) === true) {
      // }else if(baseUrl === authURL && request.context.get(CREATE_CONSENT) === true) {//REMOVEAUTH
        // console.log("shareddata----->",this.sharedData,localStorage.getItem('correlationid'));
        
            const reqCopy = request.clone({
              setHeaders: {
                // 'Authorization': `Bearer ${localStorage.getItem('consentToken')}`,//<--
                // 'Authorization': `Bearer ${this.sharedData?.consentToken}`, //<---original needed token
                'Authorization': `Bearer ${localStorage.getItem('token')}`,

                // 'x-correlation-id': `${localStorage.getItem('correlationid')}`,//<--
                'x-correlation-id': uuidv4(),
                // 'sessionid': `${localStorage.getItem('sessionid')}`, //<---
                // 'sessionid': this.sharedData?.sessionid,
                'permissions': `['consent:create']`,
                // 'group':`${localStorage.getItem('group')}`, //<--
                // 'group':this.sharedData?.group,
                'redirecturl': `${environment.redirectUrl}success`
              }
          });
            return next.handle(reqCopy);
      }else {
        console.log("else---->",localStorage.getItem('token'))
          const reqCopy = request.clone({
            setHeaders: {
              'Authorization': `Bearer ${localStorage.getItem('token')}`,
              // 'permissions': `['home:read','home:create']`
            }
             });
          return next.handle(reqCopy);
      }
    }
    
  }
}
