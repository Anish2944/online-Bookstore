import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthStore } from '../../../auth/auth.store';
import { AuthService } from '../../../auth/auth.service';

@Component({
  selector: 'app-customer-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  constructor(private store: AuthStore, private auth: AuthService) {}

  get user() {
    return this.store.user;
  }

  logout() {
    this.auth.logout();
  }
}
