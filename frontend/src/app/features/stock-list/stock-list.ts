import { Component, inject, OnInit, AfterViewInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';

import { StockService } from '../../core/services/stock.service';
import { StockDTO } from '../../core/models/stock.model';
import { ConfirmDialog } from '../../shared/confirm-dialog/confirm-dialog';
import { StockForm } from './stock-form/stock-form';
import { NotificationService } from '../../shared/notification.service';

@Component({
  selector: 'app-stock-list',
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule
  ],
  templateUrl: './stock-list.html',
  styleUrl: './stock-list.scss',
})
export class StockList implements OnInit, AfterViewInit {
  private stockService = inject(StockService);
  private dialog = inject(MatDialog);
  private notificationService = inject(NotificationService);

  dataSource = new MatTableDataSource<StockDTO>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  displayedColumns: string[] = ['id', 'productName', 'currentQuantity', 'minThreshold', 'actions'];

  ngOnInit(): void {
    this.loadItems();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  loadItems(): void {
    this.stockService.getAll().subscribe({
      next: (data: StockDTO[]) => {
        this.dataSource.data = data;
      },
      error: (err) => {
        console.error('Stoklar alinirken hata olustu:', err);
      }
    });
  }

  deleteItem(id: number): void {
    const dialogRef = this.dialog.open(ConfirmDialog, {
      data: {
        title: 'Stok Kaydını Sil',
        message: 'Bu stok kaydını silmek istediğinize emin misiniz?',
        confirmText: 'Sil'
      }
    });

    dialogRef.afterClosed().subscribe((result: boolean) => {
      if (result === true) {
        this.stockService.delete(id).subscribe({
          next: () => {
            this.loadItems();
            this.notificationService.success('Kayıt başarıyla silindi');
          },
          error: (err) => {
            console.error('Stok silinirken hata olustu:', err);
            this.notificationService.error(err.error?.message ?? 'Bir hata oluştu');
          }
        });
      }
    });
  }

  openAddDialog(): void {
    const dialogRef = this.dialog.open(StockForm, {
      width: '90vw',
      maxWidth: '800px',
      data: { item: null }
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.stockService.create(result).subscribe({
          next: () => {
            this.loadItems();
            this.notificationService.success('Kayıt başarıyla eklendi');
          },
          error: (err) => {
            console.error('Stok olusturulurken hata olustu:', err);
            this.notificationService.error(err.error?.message ?? 'Bir hata oluştu');
          }
        });
      }
    });
  }

  openEditDialog(item: StockDTO): void {
    const dialogRef = this.dialog.open(StockForm, {
      width: '90vw',
      maxWidth: '800px',
      data: { item }
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.stockService.update(item.id, result).subscribe({
          next: () => {
            this.loadItems();
            this.notificationService.success('Kayıt başarıyla güncellendi');
          },
          error: (err) => {
            console.error('Stok guncellenirken hata olustu:', err);
            this.notificationService.error(err.error?.message ?? 'Bir hata oluştu');
          }
        });
      }
    });
  }
}
