import { Component, inject } from '@angular/core';
import { MAT_SNACK_BAR_DATA, MatSnackBarRef } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

export interface SnackbarData {
  message: string;
  type: 'success' | 'error';
}

@Component({
  selector: 'app-snackbar',
  imports: [MatIconModule, MatButtonModule],
  templateUrl: './snackbar.html',
  styleUrl: './snackbar.scss',
})
export class SnackbarComponent {
  private snackBarRef = inject(MatSnackBarRef);
  data: SnackbarData = inject(MAT_SNACK_BAR_DATA);

  dismiss(): void {
    this.snackBarRef.dismiss();
  }
}
