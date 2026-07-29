import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { SuperAdminService } from './super-admin.service';

export const superAdminGuard: CanActivateFn = () => {
  const service = inject(SuperAdminService);
  const router = inject(Router);

  if (service.isLoggedIn) return true;

  router.navigate(['/super-admin/login']);
  return false;
};
