import { Component, inject, OnInit, AfterViewInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';

import { CustomerService } from '../../core/services/customer.service';
import { CustomerDTO } from '../../core/models/customer.model';
import { ConfirmDialog } from '../../shared/confirm-dialog/confirm-dialog';
import { CustomerForm } from './customer-form/customer-form';
import { NotificationService } from '../../shared/notification.service';

@Component({
  selector: 'app-customer-list',
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule
  ],
  templateUrl: './customer-list.html',
  styleUrl: './customer-list.scss',
})
export class CustomerList implements OnInit, AfterViewInit {
  private customerService = inject(CustomerService);
  private dialog = inject(MatDialog);
  private notificationService = inject(NotificationService);

  dataSource = new MatTableDataSource<CustomerDTO>([]);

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
    this.customerService.getAll().subscribe({
      next: (data: CustomerDTO[]) => {
        this.dataSource.data = data;
      },
      error: (err) => {
        console.error('Musteriler alinirken hata olustu:', err);
      }
    });
  }

  deleteItem(id: number): void {
    const dialogRef = this.dialog.open(ConfirmDialog, {
      data: {
        title: 'Müşteriyi Sil',
        message: 'Bu müşteriyi silmek istediğinize emin misiniz?',
        confirmText: 'Sil'
      }
    });

    dialogRef.afterClosed().subscribe((result: boolean) => {
      if (result === true) {
        this.customerService.delete(id).subscribe({
          next: () => {
            this.loadItems();
            this.notificationService.success('Kayıt başarıyla silindi');
          },
          error: (err) => {
            console.error('Musteri silinirken hata olustu:', err);
            this.notificationService.error(err.error?.message ?? 'Bir hata oluştu');
          }
        });
      }
    });
  }

  openAddDialog(): void {
    const dialogRef = this.dialog.open(CustomerForm, {
      width: '90vw',
      maxWidth: '800px',
      data: { item: null }
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.customerService.create(result).subscribe({
          next: () => {
            this.loadItems();
            this.notificationService.success('Kayıt başarıyla eklendi');
          },
          error: (err) => {
            console.error('Musteri olusturulurken hata olustu:', err);
            this.notificationService.error(err.error?.message ?? 'Bir hata oluştu');
          }
        });
      }
    });
  }

  openEditDialog(item: CustomerDTO): void {
    const dialogRef = this.dialog.open(CustomerForm, {
      width: '90vw',
      maxWidth: '800px',
      data: { item }
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.customerService.update(item.id, result).subscribe({
          next: () => {
            this.loadItems();
            this.notificationService.success('Kayıt başarıyla güncellendi');
          },
          error: (err) => {
            console.error('Musteri guncellenirken hata olustu:', err);
            this.notificationService.error(err.error?.message ?? 'Bir hata oluştu');
          }
        });
      }
    });
  }
}
