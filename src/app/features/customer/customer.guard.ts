import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthStore } from '../../auth/auth.store';

@Injectable({ providedIn: 'root' })
export class CustomerGuard implements CanActivate {
  constructor(private authStore: AuthStore, private router: Router) {}

  canActivate(): boolean {
    const role = this.authStore.user?.role?.trim().toLowerCase();
    if (role === 'customer') {
      return true;
    }
    if (role === 'admin') {
      this.router.navigate(['/admin']);
      return false;
    }
    this.router.navigate(['/unauthorized']);
    return false;
  }
}
