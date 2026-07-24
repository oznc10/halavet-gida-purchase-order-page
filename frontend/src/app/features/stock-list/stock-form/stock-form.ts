import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';

import { ProductService } from '../../../core/services/product.service';
import { ProductDTO } from '../../../core/models/product.model';
import { StockDTO } from '../../../core/models/stock.model';

export interface StockFormData {
  item: StockDTO | null;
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
  selector: 'app-stock-form',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule
  ],
  templateUrl: './stock-form.html',
  styleUrl: './stock-form.scss',
})
export class StockForm implements OnInit {
  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<StockForm>);
  private productService = inject(ProductService);
  data: StockFormData = inject(MAT_DIALOG_DATA);

  products: ProductDTO[] = [];

  form = this.fb.group({
    productId: [null, Validators.required],
    currentQuantity: [null, [Validators.required, Validators.min(0)]],
    minThreshold: [null, [Validators.required, Validators.min(0)]]
  }, { validators: quantityAboveThresholdValidator });

  ngOnInit(): void {
    this.productService.getAll().subscribe({
      next: (data) => this.products = data,
      error: (err) => console.error('Urunler alinirken hata olustu:', err)
    });

    if (this.data.item) {
      this.form.patchValue({
        productId: this.data.item.productId as any,
        currentQuantity: this.data.item.currentQuantity as any,
        minThreshold: this.data.item.minThreshold as any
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
