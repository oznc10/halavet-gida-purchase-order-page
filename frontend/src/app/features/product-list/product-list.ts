import { Component, inject, OnInit, AfterViewInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';

import { ProductService } from '../../core/services/product.service';
import { ProductDTO } from '../../core/models/product.model';
import { ConfirmDialog } from '../../shared/confirm-dialog/confirm-dialog';
import { ProductForm } from './product-form/product-form';
import { NotificationService } from '../../shared/notification.service';

@Component({
  selector: 'app-product-list',
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule
  ],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss',
})
export class ProductList implements OnInit, AfterViewInit {
  private productService = inject(ProductService);
  private dialog = inject(MatDialog);
  private notificationService = inject(NotificationService);

  dataSource = new MatTableDataSource<ProductDTO>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  displayedColumns: string[] = ['id', 'name', 'category', 'unitType', 'price', 'currentQuantity', 'actions'];

  ngOnInit(): void {
    this.loadItems();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  loadItems(): void {
    this.productService.getAll().subscribe({
      next: (data: ProductDTO[]) => {
        this.dataSource.data = data;
      },
      error: (err) => {
        console.error('Urunler alinirken hata olustu:', err);
      }
    });
  }

  deleteItem(item: ProductDTO): void {
    const dialogRef = this.dialog.open(ConfirmDialog, {
      data: {
        title: 'Ürünü Sil',
        message: 'Bu ürünü silmek istediğinize emin misiniz?',
        confirmText: 'Sil'
      }
    });

    dialogRef.afterClosed().subscribe((result: boolean) => {
      if (result === true) {
        this.productService.delete(item.id).subscribe({
          next: () => {
            this.loadItems();
            const message = item.stockId == null
              ? 'Stok kaydı bulunmayan ürün başarıyla silindi'
              : 'Kayıt başarıyla silindi';
            this.notificationService.success(message);
          },
          error: (err) => {
            console.error('Urun silinirken hata olustu:', err);
            this.notificationService.error(err.error?.message ?? 'Bir hata oluştu');
          }
        });
      }
    });
  }

  openAddDialog(): void {
    const dialogRef = this.dialog.open(ProductForm, {
      width: '90vw',
      maxWidth: '800px',
      data: { item: null }
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.productService.create(result).subscribe({
          next: () => {
            this.loadItems();
            this.notificationService.success('Kayıt başarıyla eklendi');
          },
          error: (err) => {
            console.error('Urun olusturulurken hata olustu:', err);
            this.notificationService.error(err.error?.message ?? 'Bir hata oluştu');
          }
        });
      }
    });
  }

  openEditDialog(item: ProductDTO): void {
    const dialogRef = this.dialog.open(ProductForm, {
      width: '90vw',
      maxWidth: '800px',
      data: { item }
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.productService.update(item.id, result).subscribe({
          next: () => {
            this.loadItems();
            this.notificationService.success('Kayıt başarıyla güncellendi');
          },
          error: (err) => {
            console.error('Urun guncellenirken hata olustu:', err);
            this.notificationService.error(err.error?.message ?? 'Bir hata oluştu');
          }
        });
      }
    });
  }
}
