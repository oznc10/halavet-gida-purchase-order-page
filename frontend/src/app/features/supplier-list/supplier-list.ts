import { Component, inject, OnInit, AfterViewInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';

import { SupplierService } from '../../core/services/supplier.service';
import { SupplierDTO } from '../../core/models/supplier.model';
import { ConfirmDialog } from '../../shared/confirm-dialog/confirm-dialog';
import { SupplierForm } from './supplier-form/supplier-form';
import { NotificationService } from '../../shared/notification.service';

@Component({
  selector: 'app-supplier-list',
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule
  ],
  templateUrl: './supplier-list.html',
  styleUrl: './supplier-list.scss',
})
export class SupplierList implements OnInit, AfterViewInit {
  private supplierService = inject(SupplierService);
  private dialog = inject(MatDialog);
  private notificationService = inject(NotificationService);

  dataSource = new MatTableDataSource<SupplierDTO>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  displayedColumns: string[] = ['id', 'name', 'mail', 'phone', 'actions'];

  ngOnInit(): void {
    this.loadItems();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  loadItems(): void {
    this.supplierService.getAll().subscribe({
      next: (data: SupplierDTO[]) => {
        this.dataSource.data = data;
      },
      error: (err) => {
        console.error('Tedarikciler alinirken hata olustu:', err);
      }
    });
  }

  deleteItem(id: number): void {
    const dialogRef = this.dialog.open(ConfirmDialog, {
      data: {
        title: 'Tedarikçiyi Sil',
        message: 'Bu tedarikçiyi silmek istediğinize emin misiniz?',
        confirmText: 'Sil'
      }
    });

    dialogRef.afterClosed().subscribe((result: boolean) => {
      if (result === true) {
        this.supplierService.delete(id).subscribe({
          next: () => {
            this.loadItems();
            this.notificationService.success('Kayıt başarıyla silindi');
          },
          error: (err) => {
            console.error('Tedarikci silinirken hata olustu:', err);
            this.notificationService.error(err.error?.message ?? 'Bir hata oluştu');
          }
        });
      }
    });
  }

  openAddDialog(): void {
    const dialogRef = this.dialog.open(SupplierForm, {
      width: '90vw',
      maxWidth: '800px',
      data: { item: null }
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.supplierService.create(result).subscribe({
          next: () => {
            this.loadItems();
            this.notificationService.success('Kayıt başarıyla eklendi');
          },
          error: (err) => {
            console.error('Tedarikci olusturulurken hata olustu:', err);
            this.notificationService.error(err.error?.message ?? 'Bir hata oluştu');
          }
        });
      }
    });
  }

  openEditDialog(item: SupplierDTO): void {
    const dialogRef = this.dialog.open(SupplierForm, {
      width: '90vw',
      maxWidth: '800px',
      data: { item }
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.supplierService.update(item.id, result).subscribe({
          next: () => {
            this.loadItems();
            this.notificationService.success('Kayıt başarıyla güncellendi');
          },
          error: (err) => {
            console.error('Tedarikci guncellenirken hata olustu:', err);
            this.notificationService.error(err.error?.message ?? 'Bir hata oluştu');
          }
        });
      }
    });
  }
}
