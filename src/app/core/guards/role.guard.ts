import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const roleGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const allowed = (route.data?.['roles'] as string[]) ?? [];
  const role = auth.role();

  if (allowed.length === 0) return true;

  if (!role || !allowed.includes(role)) {
    // ✅ Redirige a la home según rol (NO a /login para evitar bucle)
    const home = role === 'Administrador' ? '/users' : '/resources';
    router.navigate([home]);
    return false;
  }

  return true;
};