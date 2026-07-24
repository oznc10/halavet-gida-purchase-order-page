import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { BaseChartDirective } from 'ng2-charts';
import { Chart, PieController, ArcElement, Tooltip, Legend, ChartConfiguration, ChartOptions } from 'chart.js';

import { PurchaseOrderService } from '../../core/services/purchase-order.service';
import { SupplierService } from '../../core/services/supplier.service';
import { CustomerService } from '../../core/services/customer.service';
import { StockService } from '../../core/services/stock.service';
import { PurchaseOrderDTO } from '../../core/models/purchase-order.model';
import {
  SupplierDistributionDTO,
  PaymentMethodDistributionDTO
} from '../../core/models/purchase-order-stats.model';
import { PAYMENT_METHOD_LABELS, PURCHASE_STATUS_LABELS } from '../../core/models/label-maps';

Chart.register(PieController, ArcElement, Tooltip, Legend);

const SUPPLIER_CHART_COLORS = ['#1E88E5', '#8E24AA', '#3949AB', '#00897B', '#5E35B1', '#00ACC1'];
const PAYMENT_METHOD_CHART_COLORS = ['#FB8C00', '#E53935', '#FDD835', '#6D4C41', '#F4511E', '#FFB300'];

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, BaseChartDirective, MatCardModule, MatTableModule, MatIconModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {
  private purchaseOrderService = inject(PurchaseOrderService);
  private supplierService = inject(SupplierService);
  private customerService = inject(CustomerService);
  private stockService = inject(StockService);

  purchaseStatusLabels = PURCHASE_STATUS_LABELS;

  // Bu projede zone.js yok (Angular 21 zoneless varsayilani); HttpClient
  // subscribe callback'leri change detection tetiklemedigi icin gorunumde
  // kullanilan tum state signal olarak tutuluyor — .set() cagrisi Angular'a
  // guncelleme sinyalini kendisi verir.
  totalOrders = signal(0);
  pendingOrders = signal(0);
  criticalStocks = signal(0);
  totalSuppliers = signal(0);
  totalCustomers = signal(0);

  recentOrders = signal<PurchaseOrderDTO[]>([]);
  recentOrderColumns: string[] = ['id', 'supplierName', 'customerName', 'productName', 'totalPrice', 'purchaseStatus', 'orderDate'];

  supplierChartReady = signal(false);
  paymentChartReady = signal(false);

  getStatusClass(status: string): string {
    const map: Record<string, string> = {
      PENDING: 'status-badge--pending',
      APPROVED: 'status-badge--approved',
      DELIVERED: 'status-badge--delivered',
      CANCELLED: 'status-badge--cancelled'
    };
    return map[status] ?? '';
  }

  supplierChartData = signal<ChartConfiguration<'pie'>['data']>({
    labels: [],
    datasets: [{ data: [] }]
  });

  paymentMethodChartData = signal<ChartConfiguration<'pie'>['data']>({
    labels: [],
    datasets: [{ data: [] }]
  });

  chartOptions: ChartOptions<'pie'> = {
    responsive: true,
    animation: {
      animateRotate: true,
      animateScale: true,
      duration: 1500,
      easing: 'easeOutQuart'
    },
    plugins: {
      tooltip: {
        backgroundColor: '#1E3A8A',
        titleFont: { family: 'Inter' },
        bodyFont: { family: 'Inter' },
        callbacks: {
          label: (context) => {
            const dataset = context.dataset;
            const total = (dataset.data as number[]).reduce((a, b) => a + b, 0);
            const value = dataset.data[context.dataIndex] as number;
            const percentage = ((value / total) * 100).toFixed(1);
            return `${context.label}: ${value} adet (%${percentage})`;
          }
        }
      }
    }
  };

  ngOnInit(): void {
    this.purchaseOrderService.getSupplierDistribution().subscribe({
      next: (data: SupplierDistributionDTO[]) => {
        this.supplierChartData.set({
          labels: data.map(item => item.supplierName),
          datasets: [{
            data: data.map(item => item.orderCount),
            backgroundColor: SUPPLIER_CHART_COLORS.slice(0, data.length)
          }]
        });
        this.supplierChartReady.set(true);
      },
      error: (err) => {
        console.error('Tedarikci dagilimi alinirken hata olustu:', err);
      }
    });

    this.purchaseOrderService.getPaymentMethodDistribution().subscribe({
      next: (data: PaymentMethodDistributionDTO[]) => {
        this.paymentMethodChartData.set({
          labels: data.map(item => PAYMENT_METHOD_LABELS[item.paymentMethod] ?? item.paymentMethod),
          datasets: [{
            data: data.map(item => item.orderCount),
            backgroundColor: PAYMENT_METHOD_CHART_COLORS.slice(0, data.length)
          }]
        });
        this.paymentChartReady.set(true);
      },
      error: (err) => {
        console.error('Odeme tipi dagilimi alinirken hata olustu:', err);
      }
    });

    this.purchaseOrderService.getAll().subscribe({
      next: (data: PurchaseOrderDTO[]) => {
        this.totalOrders.set(data.length);
        this.pendingOrders.set(data.filter(order => order.purchaseStatus === 'PENDING').length);
        this.recentOrders.set(data.slice(0, 10));
      },
      error: (err) => {
        console.error('Siparisler alinirken hata olustu:', err);
      }
    });

    this.stockService.getAll().subscribe({
      next: (data) => {
        this.criticalStocks.set(data.filter(stock => stock.currentQuantity <= stock.minThreshold).length);
      },
      error: (err) => {
        console.error('Stoklar alinirken hata olustu:', err);
      }
    });

    this.supplierService.getAll().subscribe({
      next: (data) => {
        this.totalSuppliers.set(data.length);
      },
      error: (err) => {
        console.error('Tedarikciler alinirken hata olustu:', err);
      }
    });

    this.customerService.getAll().subscribe({
      next: (data) => {
        this.totalCustomers.set(data.length);
      },
      error: (err) => {
        console.error('Musteriler alinirken hata olustu:', err);
      }
    });
  }
}
