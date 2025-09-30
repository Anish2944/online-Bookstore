import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router } from '@angular/router';
import { AuthStore } from './auth.store';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate {
  constructor(private store: AuthStore, private router: Router, private auth: AuthService) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const expectedRoles: string[] = route.data?.['roles'] || [];
    if (!expectedRoles.length) {
      return true;
    }

    let user = this.store.user;
    if (!user && this.auth.isLoggedIn()) {
      user = this.store.loadFromStorage();
    }

    const userRole = user?.role?.trim().toLowerCase();
    const matches = userRole
      ? expectedRoles.some(r => r.trim().toLowerCase() === userRole)
      : false;

    if (matches) {
      return true;
    }

    if (!this.auth.isLoggedIn()) {
      this.router.navigate(['/login']);
      return false;
    }

    switch (userRole) {
      case 'admin':
        this.router.navigate(['/admin']);
        break;
      case 'customer':
        this.router.navigate(['/home']);
        break;
      default:
        this.router.navigate(['/unauthorized']);
        break;
    }
    return false;
  }
}
