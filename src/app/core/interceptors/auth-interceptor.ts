import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { tap } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');
  let authReq = req;
  if (token) {
    authReq = req.clone({
      headers: req.headers.set('Authorization', `Bearer ${token}`),
    });
  }

  const router = inject(Router);
  return next(authReq).pipe(
    // catch 401 and redirect
    tap({
      error: (err) => {
        if (err instanceof HttpErrorResponse && err.status === 401) {
          router.navigate(['/auth']);
        }
      },
    })
  );
};
