import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthStore } from '../../features/auth/services/auth-store';

//  Parámetros
// - route: ActivatedRouteSnapshot
// - state: RouterStateSnapshot
export const loggedGuard: CanActivateFn = () => {
  const authService = inject(AuthStore);
  const router = inject(Router);

  if (authService.userState()) {
    return true;
  }
  
  console.log('loggedGuard: userState is null, redirecting to login ...');
  authService.clearState();
  router.navigate(['/auth/login']);
  return false;
};


export const adminGuard: CanActivateFn = () => {
  const authService = inject(AuthStore);
  const router = inject(Router);

  if (authService.userState()?.role === 'admin') {
    return true;
  }
  
  console.log('adminGuard: userState.role is not admin, redirecting to home ...');
  authService.clearState();
  router.navigate(['/']);
  return false;
};