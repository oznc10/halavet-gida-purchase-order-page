import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

import { ProductDTO } from '../../../core/models/product.model';

export interface ProductFormData {
  item: ProductDTO | null;
}

export function quantityAboveThresholdValidator(control: AbstractControl): ValidationErrors | null {
  const currentQuantityControl = control.get('currentQuantity');
  const minThresholdControl = control.get('minThreshold');

  if (!currentQuantityControl || !minThresholdControl || currentQuantityControl.disabled) {
    return null;
  }

  const currentQuantity = currentQuantityControl.value;
  const minThreshold = minThresholdControl.value;

  if (currentQuantity == null || minThreshold == null) {
    return null;
  }

  return currentQuantity < minThreshold ? { quantityBelowThreshold: true } : null;
}

@Component({
  selector: 'app-product-form',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './product-form.html',
  styleUrl: './product-form.scss',
})
export class ProductForm {
  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<ProductForm>);
  data: ProductFormData = inject(MAT_DIALOG_DATA);

  form = this.fb.group({
    name: ['', [Validators.required, Validators.pattern(/^[a-zA-ZğüşıöçĞÜŞİÖÇ\s]+$/)]],
    category: ['', [Validators.required, Validators.pattern(/^[a-zA-ZğüşıöçĞÜŞİÖÇ\s]+$/)]],
    unitType: ['', [Validators.required, Validators.pattern(/^[a-zA-ZğüşıöçĞÜŞİÖÇ\s]+$/)]],
    price: [null, [Validators.required, Validators.min(0)]],
    currentQuantity: [null, [Validators.required, Validators.min(1)]],
    minThreshold: [null, [Validators.required, Validators.min(0)]]
  }, { validators: quantityAboveThresholdValidator });

  constructor() {
    if (this.data.item) {
      this.form.patchValue({
        name: this.data.item.name,
        category: this.data.item.category,
        unitType: this.data.item.unitType,
        price: this.data.item.price as any,
        currentQuantity: this.data.item.currentQuantity as any,
        minThreshold: this.data.item.minThreshold as any
      });
      this.form.get('currentQuantity')?.disable();
      this.form.get('minThreshold')?.disable();
    }
  }

  onSubmit(): void {
    if (this.form.valid) {
      if (this.data.item) {
        if (!this.form.dirty) {
          this.dialogRef.close();
          return;
        }
        const { currentQuantity, minThreshold, ...rest } = this.form.value;
        this.dialogRef.close(rest);
      } else {
        this.dialogRef.close(this.form.value);
      }
    } else {
      this.form.markAllAsTouched();
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}
