import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthStore } from '../../features/auth/services/auth-store';
import { map, Observable, of } from 'rxjs';
import { UserState } from '../../features/auth/types/user';

/**
 * The signature of a function used as a canActivate guard
 * on a Route return boolean or a UrlTree o el Observable/Promise correspondiente.
 *
 * If all guards return true, navigation continues.
 * If any guard returns false, navigation is cancelled.
 * If any guard returns a UrlTree,
 * the current navigation is cancelled
 * and a new navigation begins to the UrlTree
 * returned from the guard.
 */

//  Parámetros
// - route: ActivatedRouteSnapshot
// - state: RouterStateSnapshot
export const loggedGuard: CanActivateFn = () => {
  const router = inject(Router);
  const authStore = inject(AuthStore);
  // const verifyUser = (): Observable<UserState | null> => {
  //   if (authStore.userState()) {
  //     return of(authStore.userState());
  //   }

  //   console.log('loggedGuard: userState is null, redirecting to login ...');
  //   authStore.clearState();
  //   return of(null);
  // };
  return authStore.verifyUser().pipe(
    map((userState) => (userState ? true : router.createUrlTree(['/auth', '/login']))),
  );
};

export const loggedGuardSync: CanActivateFn = () => {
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
  const authStore = inject(AuthStore);
  const router = inject(Router);

  const verifyUserRole = (role = 'admin'): Observable<UserState | null> => {
    if (authStore.userState()?.role === role) {
      return of(authStore.userState());
    }

    console.log('adminGuard: userState.role is not admin, redirecting to home ...');
    authStore.clearState();
    return of(null);
  };
  return verifyUserRole().pipe(
    map((userState) => (userState ? true : router.createUrlTree(['/']))),
  );
};

export const adminGuardSync: CanActivateFn = () => {
  const authStore = inject(AuthStore);
  const router = inject(Router);

  if (authStore.userState()?.role === 'admin') {
    return true;
  }

  console.log('adminGuard: userState.role is not admin, redirecting to home ...');
  authStore.clearState();
  router.navigate(['/']);
  return false;
};
