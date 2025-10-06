import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '../service/auth/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private authService: AuthService,private router: Router) {}

  async canActivate(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    route: ActivatedRouteSnapshot,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars, @typescript-eslint/no-explicit-any
    state: RouterStateSnapshot): Promise<any> {
      console.log("this.authService.isLoggedIn()",this.authService.isLoggedIn())
      const data = await this.authService.isLoggedIn()
      if (!data) {
        this.router.navigate(['/auth']);; // go to login if not authenticated
        return false;
      }
      return true;
  }
  
}
