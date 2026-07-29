import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AdminService } from './admin.service';

export const adminGuard: CanActivateFn = () => {
  const service = inject(AdminService);
  const router = inject(Router);

  if (service.isLoggedIn) return true;

  router.navigate(['/admin/login']);
  return false;
};
