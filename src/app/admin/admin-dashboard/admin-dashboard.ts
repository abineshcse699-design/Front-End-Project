// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-admin-dashboard',
//   imports: [],
//   templateUrl: './admin-dashboard.html',
//   styleUrl: './admin-dashboard.css',
// })
// export class AdminDashboard {

// }

import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AdminService, FeatureFlag } from '../admin.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-dashboard.html',
})
export class AdminDashboard implements OnInit {
  flags = signal<FeatureFlag[]>([]);
  newKey = '';
  newEnabled = false;
  error = signal<string | null>(null);

  constructor(public adminService: AdminService, private router: Router) {}

  ngOnInit(): void {
    this.loadFlags();
  }

  loadFlags(): void {
    this.adminService.listFlags().subscribe({
      next: (flags) => this.flags.set(flags),
      error: () => this.logout(),
    });
  }

  createFlag(): void {
    this.error.set(null);
    const key = this.newKey.trim();
    if (!key) {
      this.error.set('Enter a feature key first.');
      return;
    }

    this.adminService.createFlag(key, this.newEnabled).subscribe({
      next: () => {
        this.newKey = '';
        this.newEnabled = false;
        this.loadFlags();
      },
      error: (err) => this.error.set(err?.error?.error || 'Failed to create flag'),
    });
  }

  toggleFlag(flag: FeatureFlag): void {
    this.adminService.updateFlag(flag.id, !flag.enabled).subscribe(() => this.loadFlags());
  }

  deleteFlag(flag: FeatureFlag): void {
    if (!confirm(`Delete "${flag.key}"?`)) return;
    this.adminService.deleteFlag(flag.id).subscribe(() => this.loadFlags());
  }

  logout(): void {
    this.adminService.logout();
    this.router.navigate(['/admin/login']);
  }
}
