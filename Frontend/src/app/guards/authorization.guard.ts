/*
import {CanActivateFn, Router} from '@angular/router';
import {inject} from "@angular/core";
import {AuthService} from "../services/auth.service";

export const authorizationGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  if (authService.roles.includes("ADMIN")) {
    return true;
  } else {
    router.navigateByUrl('/login');
    return false;
  }
};
*/


import { Injectable } from '@angular/core';
import { AuthService } from '../services/auth.service';
import {ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot} from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthorizationGuard {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    if (this.authService.roles && this.authService.roles.includes('ADMIN')) {
      return true;
    } else {
      this.router.navigateByUrl('/admin/not-authorised');
      return false;
    }
  }
}

