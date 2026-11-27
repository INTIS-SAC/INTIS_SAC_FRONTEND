import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  // ✅ Llamar al método booleano, NO al signal
  if (auth.checkAuth()) return true;
  return router.createUrlTree(['/login']);
};