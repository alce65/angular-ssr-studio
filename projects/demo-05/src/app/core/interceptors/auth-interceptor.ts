import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const router = inject(Router);
  const isApp: boolean = req.url.includes(environment.frontUrl);

  if (!isApp) {
    return next(req);
  }

  const authRequest = req.clone({
    withCredentials: true,
  });
  return next(authRequest).pipe(
    catchError((error) => {
      // Manejar errores si es necesario

      console.error('[AuthInterceptor] HTTP error:', error);

      const finalError = !(error instanceof HttpErrorResponse)
      ? new HttpErrorResponse({ error: error, 
        status: 500 })
      : error;

      if (finalError.status === 401 && !router.url.includes('/login')) {
        router.navigate(['/login']);
      }

      return throwError(() => finalError);
    })
  );
};
