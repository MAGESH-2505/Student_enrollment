import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, retry } from 'rxjs/operators';
import { NotificationService } from '../services/notification.service';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  constructor(private notify: NotificationService) {}

  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return next.handle(req).pipe(
      retry(1),
      catchError((err: HttpErrorResponse) => {
        let message = 'An error occurred. Please try again.';
        if (err.status === 0) message = 'Cannot connect to server. Check your connection.';
        else if (err.status === 404) message = 'Requested resource not found.';
        else if (err.status === 500) message = 'Server error. Please try again later.';
        this.notify.error(message);
        return throwError(() => new Error(message));
      })
    );
  }
}
