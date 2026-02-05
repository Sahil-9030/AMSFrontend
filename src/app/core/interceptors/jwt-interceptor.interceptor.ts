import {
  HttpInterceptorFn,
  HttpRequest,
  HttpHandlerFn,
  HttpErrorResponse
} from '@angular/common/http';
import { inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, throwError } from 'rxjs';
import { catchError, filter, switchMap, take } from 'rxjs/operators';

/* ------------------------------------------------------------------
   🔒 REFRESH STATE (MODULE LEVEL – SHARED ACROSS REQUESTS)
------------------------------------------------------------------- */
let isRefreshing = false;
const refreshTokenSubject = new BehaviorSubject<string | null>(null);

/* ------------------------------------------------------------------
   ✅ INTERCEPTOR
------------------------------------------------------------------- */
export const jwtInterceptorInterceptor: HttpInterceptorFn = (
  req: HttpRequest<any>,
  next: HttpHandlerFn
) => {

  const http = inject(HttpClient);

  /* ---------------------------------------------------------------
     🚫 DO NOT INTERCEPT REFRESH ENDPOINT (CRITICAL)
  ---------------------------------------------------------------- */
  if (req.url.includes('/public/refresh')) {
    return next(req);
  }

  /* ---------------------------------------------------------------
     🔐 ATTACH ACCESS TOKEN
  ---------------------------------------------------------------- */
  const token = localStorage.getItem('adminToken');

  let authReq = req;
  if (token) {
    authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(authReq).pipe(

    catchError((error: HttpErrorResponse) => {

      /* -----------------------------------------------------------
         🔄 HANDLE TOKEN EXPIRY
      ------------------------------------------------------------ */
      if (error.status === 401 || error.status === 403) {

        /* 🔒 IF REFRESH ALREADY RUNNING → WAIT */
        if (isRefreshing) {
          return refreshTokenSubject.pipe(
            filter(token => token !== null),
            take(1),
            switchMap(token =>
              next(
                req.clone({
                  setHeaders: {
                    Authorization: `Bearer ${token}`
                  }
                })
              )
            )
          );
        }

        /* 🔒 START REFRESH */
        isRefreshing = true;
        refreshTokenSubject.next(null);

        return http.post<any>(
          'http://localhost:9900/public/refresh',
          {},
          { withCredentials: true } // refresh token from cookie
        ).pipe(

          switchMap(res => {
            const newToken = res.token;

            // ✅ SAVE NEW TOKEN
            localStorage.setItem('adminToken', newToken);

            isRefreshing = false;
            refreshTokenSubject.next(newToken);

            // 🔁 RETRY ORIGINAL REQUEST
            return next(
              req.clone({
                setHeaders: {
                  Authorization: `Bearer ${newToken}`
                }
              })
            );
          }),

          catchError(err => {
            // ❌ REFRESH FAILED → LOGOUT
            isRefreshing = false;
            localStorage.removeItem('adminToken');
            return throwError(() => err);
          })
        );
      }

      return throwError(() => error);
    })
  );
};
