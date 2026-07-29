// import { Routes } from '@angular/router';

// export const routes: Routes = [];

import { Routes } from '@angular/router';

import { SuperAdminLogin } from './super-admin/super-admin-login/super-admin-login';
import { SuperAdminDashboard } from './super-admin/super-admin-dashboard/super-admin-dashboard';
import { superAdminGuard } from './super-admin/super-admin.guard';

import { AdminAuth } from './admin/admin-auth/admin-auth';
import { AdminDashboard } from './admin/admin-dashboard/admin-dashboard';
import { adminGuard } from './admin/admin.guard';

import { UserCheck } from './user/user-check/user-check';

export const routes: Routes = [
  // { path: '', redirectTo: 'user', pathMatch: 'full' },
  { path: '', redirectTo: 'super-admin/login', pathMatch: 'full' },

  { path: 'super-admin/login', component: SuperAdminLogin },
  { path: 'super-admin/dashboard', component: SuperAdminDashboard, canActivate: [superAdminGuard] },

  { path: 'admin/login', component: AdminAuth },
  { path: 'admin/dashboard', component: AdminDashboard, canActivate: [adminGuard] },

  { path: 'user', component: UserCheck },

  // { path: '**', redirectTo: 'user' },
];
