import { Injectable } from '@angular/core';
import { MatSnackBar, MatSnackBarConfig } from '@angular/material/snack-bar';

@Injectable({ providedIn: 'root' })
export class ToastService {
  private readonly defaultConfig: MatSnackBarConfig = {
    duration: 3500,
    horizontalPosition: 'right',
    verticalPosition: 'top'
  };

  constructor(private snackBar: MatSnackBar) {}

  success(message: string) {
    this.open(message, ['toast', 'toast-success']);
  }

  error(message: string) {
    this.open(message, ['toast', 'toast-error']);
  }

  info(message: string) {
    this.open(message, ['toast', 'toast-info']);
  }

  private open(message: string, panelClass: string[]) {
    this.snackBar.open(message, 'Close', {
      ...this.defaultConfig,
      panelClass
    });
  }
}
