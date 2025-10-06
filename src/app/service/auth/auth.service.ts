import { Injectable } from '@angular/core';
import { catchError, from, of, switchMap, throwError } from 'rxjs';
import { CustomKeycloakService } from 'src/app/core/services/custom-keycloak.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private customKeycloakService: CustomKeycloakService) { }

  async isLoggedIn() {

    const currentDate = new Date();
    const currentTimeInSeconds = Math.floor(currentDate.getTime() / 1000);
    const tokenExp = JSON.parse(localStorage.getItem('tokenExp'));
    const refreshTokenExp = JSON.parse(localStorage.getItem('refreshTokenExp'));

    if(currentTimeInSeconds >= tokenExp && currentTimeInSeconds <= refreshTokenExp) {
      // await this.customKeycloakService.checkToken();
      return from(this.customKeycloakService.checkToken()).pipe(
        switchMap((res:string)=>{
          console.log("res---->",res)
          const token = res; // get token from local storage

          if(token) {
          const payload = atob(token?.split('.')[1]); // decode payload of token
      
          const parsedPayload = JSON.parse(payload); // convert payload into an Object
        
          console.log("parsedPayload.exp > Date.now() / 1000",parsedPayload.exp > Date.now() / 1000)
      
          return of(parsedPayload.exp > Date.now() / 1000); // check if token is expired
      
          }else {
            return of(false)
          }
        }),
        catchError((error) => throwError(error))
      );
    }else {
      const token = localStorage.getItem('token'); // get token from local storage

      if(token) {
      const payload = atob(token?.split('.')[1]); // decode payload of token
  
      const parsedPayload = JSON.parse(payload); // convert payload into an Object
    
      console.log("parsedPayload.exp > Date.now() / 1000",parsedPayload.exp > Date.now() / 1000)
  
      return parsedPayload.exp > Date.now() / 1000; // check if token is expired
  
      }else {
        return false;
      }
    }
  }
}
