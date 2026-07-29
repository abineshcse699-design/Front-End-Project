// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-admin-auth',
//   imports: [],
//   templateUrl: './admin-auth.html',
//   styleUrl: './admin-auth.css',
// })
// export class AdminAuth {

// }


import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AdminService } from '../admin.service';

type Tab = 'login' | 'signup';

@Component({
  selector: 'app-admin-auth',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './admin-auth.html',
})
export class AdminAuth {
  tab = signal<Tab>('login');

  loginEmail = '';
  loginPassword = '';
  loginError = signal<string | null>(null);

  signupOrgId: number | null = null;
  signupEmail = '';
  signupPassword = '';
  signupError = signal<string | null>(null);
  signupSuccess = signal<string | null>(null);

  constructor(private adminService: AdminService, private router: Router) {}

  switchTab(tab: Tab): void {
    this.tab.set(tab);
  }

  submitLogin(): void {
    this.loginError.set(null);

    this.adminService.login(this.loginEmail.trim(), this.loginPassword).subscribe({
      next: () => this.router.navigate(['/admin/dashboard']),
      error: (err) => this.loginError.set(err?.error?.error || 'Login failed'),
    });
  }

  submitSignup(): void {
    this.signupError.set(null);
    this.signupSuccess.set(null);

    if (!this.signupOrgId) {
      this.signupError.set('Enter your organization ID.');
      return;
    }

    this.adminService
      .signup(this.signupOrgId, this.signupEmail.trim(), this.signupPassword)
      .subscribe({
        next: () => {
          this.signupSuccess.set('Account created — you can log in now.');
          this.loginEmail = this.signupEmail.trim();
          this.tab.set('login');
        },
        error: (err) => this.signupError.set(err?.error?.error || 'Signup failed'),
      });
  }
}
