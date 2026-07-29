// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-super-admin-login',
//   imports: [],
//   templateUrl: './super-admin-login.html',
//   styleUrl: './super-admin-login.css',
// })
// export class SuperAdminLogin {

// }


import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SuperAdminService } from '../super-admin.service';

@Component({
  selector: 'app-super-admin-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './super-admin-login.html',
})
export class SuperAdminLogin {
  email = 'superadmin@byepo.com';
  password = '';
  error = signal<string | null>(null);
  loading = signal(false);

  constructor(private superAdminService: SuperAdminService, private router: Router) {}

  submit(): void {
    this.error.set(null);
    this.loading.set(true);

    this.superAdminService.login(this.email.trim(), this.password).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/super-admin/dashboard']);
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(err?.error?.error || 'Login failed');
      },
    });
  }
}
