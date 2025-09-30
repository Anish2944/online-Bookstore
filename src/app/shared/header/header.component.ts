import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthStore } from '../../auth/auth.store';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  constructor(private store: AuthStore, private auth: AuthService, private router: Router) {}

  get user$() {
    return this.store.user$;
  }

  homeLink(role: string | undefined | null): string {
    return this.isAdmin(role) ? '/admin' : '/home';
  }

  isAdmin(role: string | undefined | null): boolean {
    return this.normalizeRole(role) === 'admin';
  }

  isCustomer(role: string | undefined | null): boolean {
    return this.normalizeRole(role) === 'customer';
  }

  private normalizeRole(role: string | undefined | null): string {
    return (role ?? '').trim().toLowerCase();
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
