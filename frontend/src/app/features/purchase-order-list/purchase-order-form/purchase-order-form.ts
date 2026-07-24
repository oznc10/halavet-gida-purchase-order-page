import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MAT_DATE_LOCALE, MatDateFormats, MAT_DATE_FORMATS } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MomentDateAdapter, MAT_MOMENT_DATE_ADAPTER_OPTIONS } from '@angular/material-moment-adapter';
import { DateAdapter } from '@angular/material/core';
import moment from 'moment';

import { SupplierService } from '../../../core/services/supplier.service';
import { CustomerService } from '../../../core/services/customer.service';
import { ProductService } from '../../../core/services/product.service';
import { SupplierDTO } from '../../../core/models/supplier.model';
import { CustomerDTO } from '../../../core/models/customer.model';
import { ProductDTO } from '../../../core/models/product.model';
import { PurchaseOrderDTO } from '../../../core/models/purchase-order.model';

export interface PurchaseOrderFormData {
  order: PurchaseOrderDTO | null;
}

export function maxAvailableQuantityValidator(maxGetter: () => number | null) {
  return (control: AbstractControl): ValidationErrors | null => {
    const max = maxGetter();
    if (max == null || control.value == null || control.value === '') {
      return null;
    }
    return control.value > max ? { maxQuantity: max } : null;
  };
}

export const TR_DATE_FORMATS: MatDateFormats = {
  parse: {
    dateInput: 'DD/MM/YYYY'
  },
  display: {
    dateInput: 'DD/MM/YYYY',
    monthYearLabel: 'MMM YYYY',
    dateA11yLabel: 'LL',
    monthYearA11yLabel: 'MMMM YYYY'
  }
};

@Component({
  selector: 'app-purchase-order-form',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatButtonModule
  ],
  providers: [
    { provide: MAT_DATE_LOCALE, useValue: 'tr-TR' },
    { provide: DateAdapter, useClass: MomentDateAdapter, deps: [MAT_DATE_LOCALE, MAT_MOMENT_DATE_ADAPTER_OPTIONS] },
    { provide: MAT_DATE_FORMATS, useValue: TR_DATE_FORMATS }
  ],
  templateUrl: './purchase-order-form.html',
  styleUrl: './purchase-order-form.scss',
})
export class PurchaseOrderForm implements OnInit {
  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<PurchaseOrderForm>);
  private supplierService = inject(SupplierService);
  private customerService = inject(CustomerService);
  private productService = inject(ProductService);
  data: PurchaseOrderFormData = inject(MAT_DIALOG_DATA);

  suppliers: SupplierDTO[] = [];
  customers: CustomerDTO[] = [];
  products: ProductDTO[] = [];

  today = new Date();

  private selectedProductMaxQuantity: number | null = null;

  form = this.fb.group({
    supplierId: [null, Validators.required],
    customerId: [null, Validators.required],
    productId: [null, Validators.required],
    quantity: [null, [
      Validators.required,
      Validators.min(1),
      maxAvailableQuantityValidator(() => this.selectedProductMaxQuantity)
    ]],
    unitPrice: this.fb.control<number | null>({ value: null, disabled: true }, Validators.required),
    paymentMethod: [null, Validators.required],
    purchaseStatus: [null, Validators.required],
    orderDate: [null, Validators.required]
  });

  ngOnInit(): void {
    this.supplierService.getAll().subscribe({
      next: (data) => this.suppliers = data,
      error: (err) => console.error('Tedarikciler alinirken hata olustu:', err)
    });

    this.customerService.getAll().subscribe({
      next: (data) => this.customers = data,
      error: (err) => console.error('Musteriler alinirken hata olustu:', err)
    });

    this.productService.getAll().subscribe({
      next: (data) => this.products = data,
      error: (err) => console.error('Urunler alinirken hata olustu:', err)
    });

    this.form.get('productId')?.valueChanges.subscribe((productId) => {
      const selectedProduct = this.products.find(p => p.id === productId);
      if (selectedProduct) {
        this.form.get('unitPrice')?.setValue(selectedProduct.price);
        this.selectedProductMaxQuantity = selectedProduct.currentQuantity;
        this.form.get('quantity')?.updateValueAndValidity();
      }
    });

    if (this.data.order) {
      const order = this.data.order;
      this.form.patchValue({
        supplierId: order.supplierId as any,
        customerId: order.customerId as any,
        productId: order.productId as any,
        quantity: order.quantity as any,
        unitPrice: order.unitPrice as any,
        paymentMethod: order.paymentMethod as any,
        purchaseStatus: order.purchaseStatus as any,
        orderDate: moment(order.orderDate) as any
      });
    }
  }

  onSubmit(): void {
    if (this.form.valid) {
      if (this.data.order && !this.form.dirty) {
        this.dialogRef.close();
        return;
      }
      const formValue = this.form.value;
      const orderDateMoment = formValue.orderDate as any; // Moment nesnesi
      const formattedDate = orderDateMoment.format('YYYY-MM-DD');

      const result = {
        ...formValue,
        unitPrice: this.form.get('unitPrice')?.value,
        orderDate: formattedDate
      };

      this.dialogRef.close(result);
    } else {
      this.form.markAllAsTouched();
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}
