import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { NotificationService } from '../services/notification.service';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  // Simulated auth — in a real app, check a token/session
  private isAuthenticated = true;

  constructor(private router: Router, private notify: NotificationService) {}

  canActivate(): boolean {
    if (this.isAuthenticated) return true;
    this.notify.warning('Please log in to access the enrollment page.');
    this.router.navigate(['/dashboard']);
    return false;
  }
}
