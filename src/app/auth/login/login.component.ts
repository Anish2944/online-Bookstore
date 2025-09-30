import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';
import { ToastService } from '../../shared/toast.service';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(private auth: AuthService, private router: Router, private toast: ToastService) {}

  login() {
    this.auth.login({ email: this.email, password: this.password })
    .subscribe({
      next: () => {
        this.toast.success('Login successful!');
        this.router.navigate(['/home']);
      },
      error: err => {
        const message = err?.error?.message ?? 'Something went wrong while logging in.';
        this.toast.error(message);
        console.error(err);
      }
    });
  }
}
