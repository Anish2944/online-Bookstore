import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthStore } from '../../auth/auth.store';

@Injectable({ providedIn: 'root' })
export class AdminGuard implements CanActivate {
  constructor(private authStore: AuthStore, private router: Router) {}

  canActivate(): boolean {
    const role = this.authStore.user?.role?.trim().toLowerCase();
    if (role === 'admin') {
      return true;
    }
    if (role === 'customer') {
      this.router.navigate(['/home']);
      return false;
    }
    this.router.navigate(['/unauthorized']);
    return false;
  }
}
