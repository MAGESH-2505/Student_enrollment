import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  constructor(private snackBar: MatSnackBar) {}

  success(msg: string) {
    this.snackBar.open(msg, 'Close', { duration: 3500, panelClass: ['snack-success'], horizontalPosition: 'right', verticalPosition: 'bottom' });
  }
  error(msg: string) {
    this.snackBar.open(msg, 'Close', { duration: 5000, panelClass: ['snack-error'], horizontalPosition: 'right', verticalPosition: 'bottom' });
  }
  info(msg: string) {
    this.snackBar.open(msg, 'OK', { duration: 3000, panelClass: ['snack-info'], horizontalPosition: 'right', verticalPosition: 'bottom' });
  }
  warning(msg: string) {
    this.snackBar.open(msg, 'OK', { duration: 4000, panelClass: ['snack-warning'], horizontalPosition: 'right', verticalPosition: 'bottom' });
  }
}
