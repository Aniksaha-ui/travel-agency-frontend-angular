import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { environment } from '@env/environment';
import { AppdataService } from '@core/services/app-data.service';

function getAccessToken(): string | null {
  const token =
    localStorage.getItem('access_token') ||
    localStorage.getItem('accessToken') ||
    localStorage.getItem('token') ||
    localStorage.getItem('auth_token');

  return token ? token.replace(/^"|"$/g, '').trim() : null;
}

function shouldAttachToken(requestUrl: string): boolean {
  const apiUrl = new URL(environment.apiBaseUrl, window.location.origin);
  const normalizedRequestUrl = new URL(requestUrl, window.location.origin);
  const apiPathPrefix = apiUrl.pathname.replace(/\/+$/, '');

  return (
    normalizedRequestUrl.href.startsWith(environment.apiBaseUrl) ||
    normalizedRequestUrl.pathname.startsWith(`${apiPathPrefix}/`) ||
    normalizedRequestUrl.pathname === apiPathPrefix
  );
}

function isUnauthenticated(error: HttpErrorResponse): boolean {
  const message = String(error.error?.message || error.message || '').toLowerCase();
  return error.status === 401 || message.includes('unauthenticated');
}

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const appdata = inject(AppdataService);

  const token = getAccessToken();
  const requestToSend =
    token && shouldAttachToken(req.url) && !req.headers.has('Authorization')
      ? req.clone({
          setHeaders: {
            Authorization: `Bearer ${token}`,
          },
        })
      : req;

  return next(requestToSend).pipe(
    catchError((error: HttpErrorResponse) => {
      if (isUnauthenticated(error)) {
        ['access_token', 'accessToken', 'token', 'auth_token', 'user', 'isLoggedIn'].forEach((key) =>
          localStorage.removeItem(key)
        );
        appdata.userInfo.next(false);
        appdata.loginStatus.next(false);
        router.navigate(['/']);
      }
      return throwError(() => error);
    })
  );
};
