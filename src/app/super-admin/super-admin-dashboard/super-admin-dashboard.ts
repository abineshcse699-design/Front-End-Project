// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-super-admin-dashboard',
//   imports: [],
//   templateUrl: './super-admin-dashboard.html',
//   styleUrl: './super-admin-dashboard.css',
// })
// export class SuperAdminDashboard {

// }

import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Organization, SuperAdminService } from '../super-admin.service';

@Component({
  selector: 'app-super-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './super-admin-dashboard.html',
})
export class SuperAdminDashboard implements OnInit {
  organizations = signal<Organization[]>([]);
  newOrgName = '';
  error = signal<string | null>(null);
  success = signal<string | null>(null);

  constructor(private superAdminService: SuperAdminService, private router: Router) {}

  ngOnInit(): void {
    this.loadOrganizations();
  }

  loadOrganizations(): void {
    this.superAdminService.listOrganizations().subscribe({
      next: (orgs) => this.organizations.set(orgs),
      error: () => this.logout(), // token expired/invalid — bounce back to login
    });
  }

  createOrganization(): void {
    this.error.set(null);
    this.success.set(null);

    const name = this.newOrgName.trim();
    if (!name) {
      this.error.set('Enter a name first.');
      return;
    }

    this.superAdminService.createOrganization(name).subscribe({
      next: (org) => {
        this.newOrgName = '';
        this.success.set(`Created "${org.name}".`);
        this.loadOrganizations();
      },
      error: (err) => this.error.set(err?.error?.error || 'Failed to create organization'),
    });
  }

  logout(): void {
    this.superAdminService.logout();
    this.router.navigate(['/super-admin/login']);
  }
}
