// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-user-check',
//   imports: [],
//   templateUrl: './user-check.html',
//   styleUrl: './user-check.css',
// })
// export class UserCheck {

// }


import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PublicOrganization, UserService } from '../user.service';

@Component({
  selector: 'app-user-check',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-check.html',
})
export class UserCheck implements OnInit {
  organizations = signal<PublicOrganization[]>([]);
  selectedOrgId: number | null = null;
  featureKey = '';

  result = signal<{ status: 'on' | 'off' | 'err'; message: string } | null>(null);

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.userService.listOrganizations().subscribe({
      next: (orgs) => {
        this.organizations.set(orgs);
        if (orgs.length) this.selectedOrgId = orgs[0].id;
      },
      error: () => this.organizations.set([]),
    });
  }

  checkFeature(): void {
    const key = this.featureKey.trim();
    if (!this.selectedOrgId || !key) {
      this.result.set({ status: 'err', message: 'Pick an organization and enter a feature key.' });
      return;
    }

    this.userService.checkFeature(this.selectedOrgId, key).subscribe({
      next: (res) =>
        this.result.set({
          status: res.enabled ? 'on' : 'off',
          message: `${res.enabled ? 'Enabled' : 'Disabled'} — "${res.key}" for ${res.orgName}`,
        }),
      error: (err) =>
        this.result.set({ status: 'err', message: err?.error?.error || 'Something went wrong.' }),
    });
  }
}
