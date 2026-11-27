import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const roleGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (!auth.checkAuth()) return router.createUrlTree(['/login']);

  const allowed = (route.data?.['roles'] as string[] | undefined) ?? [];
  if (allowed.length === 0) return true;

  const current = auth.role();
  return current && allowed.includes(current)
    ? true
    : router.createUrlTree(['/login']);
};