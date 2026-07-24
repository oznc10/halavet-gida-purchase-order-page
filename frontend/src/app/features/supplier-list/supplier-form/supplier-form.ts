import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

import { SupplierDTO } from '../../../core/models/supplier.model';

export interface SupplierFormData {
  item: SupplierDTO | null;
}

@Component({
  selector: 'app-supplier-form',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './supplier-form.html',
  styleUrl: './supplier-form.scss',
})
export class SupplierForm {
  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<SupplierForm>);
  data: SupplierFormData = inject(MAT_DIALOG_DATA);

  form = this.fb.group({
    name: ['', Validators.required],
    mail: ['', [Validators.required, Validators.pattern(/^.+@.+\.com$/)]],
    phone: ['', [Validators.required, Validators.pattern(/^0[0-9]{10}$/)]]
  });

  constructor() {
    if (this.data.item) {
      this.form.patchValue({
        name: this.data.item.name,
        mail: this.data.item.mail,
        phone: this.data.item.phone
      });
    }
  }

  onSubmit(): void {
    if (this.form.valid) {
      if (this.data.item && !this.form.dirty) {
        this.dialogRef.close();
        return;
      }
      this.dialogRef.close(this.form.value);
    } else {
      this.form.markAllAsTouched();
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}
