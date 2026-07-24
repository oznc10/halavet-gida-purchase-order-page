import { Component, inject, OnInit, AfterViewInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';

import { PurchaseOrderService } from '../../core/services/purchase-order.service';
import { PurchaseOrderDTO } from '../../core/models/purchase-order.model';
import { ConfirmDialog } from '../../shared/confirm-dialog/confirm-dialog';
import { PurchaseOrderForm } from './purchase-order-form/purchase-order-form';
import { PAYMENT_METHOD_LABELS, PURCHASE_STATUS_LABELS } from '../../core/models/label-maps';
import { NotificationService } from '../../shared/notification.service';

@Component({
  selector: 'app-purchase-order-list',
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule
  ],
  templateUrl: './purchase-order-list.html',
  styleUrl: './purchase-order-list.scss',
})
export class PurchaseOrderList implements OnInit, AfterViewInit {
  private purchaseOrderService = inject(PurchaseOrderService);
  private dialog = inject(MatDialog);
  private notificationService = inject(NotificationService);

  dataSource = new MatTableDataSource<PurchaseOrderDTO>([]);

  paymentMethodLabels = PAYMENT_METHOD_LABELS;
  purchaseStatusLabels = PURCHASE_STATUS_LABELS;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  displayedColumns: string[] = [
    'id',
    'supplierName',
    'customerName',
    'productName',
    'quantity',
    'unitPrice',
    'totalPrice',
    'paymentMethod',
    'purchaseStatus',
    'orderDate',
    'actions'
  ];

  ngOnInit(): void {
    this.loadOrders();
  }

  getStatusClass(status: string): string {
    const map: Record<string, string> = {
      PENDING: 'status-badge--pending',
      APPROVED: 'status-badge--approved',
      DELIVERED: 'status-badge--delivered',
      CANCELLED: 'status-badge--cancelled'
    };
    return map[status] ?? '';
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  loadOrders(): void {
    this.purchaseOrderService.getAll().subscribe({
      next: (data: PurchaseOrderDTO[]) => {
        this.dataSource.data = data;
      },
      error: (err) => {
        console.error('Siparisler alinirken hata olustu:', err);
      }
    });
  }

  deleteOrder(id: number): void {
    const dialogRef = this.dialog.open(ConfirmDialog, {
      data: {
        title: 'Siparişi Sil',
        message: 'Bu siparişi silmek istediğinize emin misiniz?',
        confirmText: 'Sil'
      }
    });

    dialogRef.afterClosed().subscribe((result: boolean) => {
      if (result === true) {
        this.purchaseOrderService.delete(id).subscribe({
          next: () => {
            this.loadOrders();
            this.notificationService.success('Kayıt başarıyla silindi');
          },
          error: (err) => {
            console.error('Siparis silinirken hata olustu:', err);
            this.notificationService.error(err.error?.message ?? 'Bir hata oluştu');
          }
        });
      }
    });
  }

  openAddDialog(): void {
    const dialogRef = this.dialog.open(PurchaseOrderForm, {
      width: '90vw',
      maxWidth: '800px',
      data: { order: null }
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.purchaseOrderService.create(result).subscribe({
          next: () => {
            this.loadOrders();
            this.notificationService.success('Kayıt başarıyla eklendi');
          },
          error: (err) => {
            console.error('Siparis olusturulurken hata olustu:', err);
            this.notificationService.error(err.error?.message ?? 'Bir hata oluştu');
          }
        });
      }
    });
  }

  openEditDialog(order: PurchaseOrderDTO): void {
    const dialogRef = this.dialog.open(PurchaseOrderForm, {
      width: '90vw',
      maxWidth: '800px',
      data: { order }
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.purchaseOrderService.update(order.id, result).subscribe({
          next: () => {
            this.loadOrders();
            this.notificationService.success('Kayıt başarıyla güncellendi');
          },
          error: (err) => {
            console.error('Siparis guncellenirken hata olustu:', err);
            this.notificationService.error(err.error?.message ?? 'Bir hata oluştu');
          }
        });
      }
    });
  }
}
