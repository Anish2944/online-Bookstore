import { Component } from '@angular/core';
import { AuthService } from '../auth.service';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ToastService } from '../../shared/toast.service';
@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  name = '';
  email = '';
  password = '';

  constructor(private auth: AuthService, private router: Router, private toast: ToastService) {}

  register() {
    this.auth.register({ name: this.name, email: this.email, password: this.password, role: 'Customer' })
      .subscribe({
        next: () => {
          this.toast.success('Account created! You can log in now.');
          this.router.navigate(['/login']);
        },
        error: err => {
          const message = err?.error?.message ?? 'Registration failed. Please try again.';
          this.toast.error(message);
        }
      });
  }
}
