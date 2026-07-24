import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./features/dashboard/dashboard').then(m => m.Dashboard)
  },
  {
    path: 'purchase-orders',
    loadComponent: () => import('./features/purchase-order-list/purchase-order-list').then(m => m.PurchaseOrderList)
  },
  {
    path: 'suppliers',
    loadComponent: () => import('./features/supplier-list/supplier-list').then(m => m.SupplierList)
  },
  {
    path: 'customers',
    loadComponent: () => import('./features/customer-list/customer-list').then(m => m.CustomerList)
  },
  {
    path: 'products',
    loadComponent: () => import('./features/product-list/product-list').then(m => m.ProductList)
  },
  {
    path: 'stocks',
    loadComponent: () => import('./features/stock-list/stock-list').then(m => m.StockList)
  },
  {
    path: 'login',
    loadComponent: () => import('./features/login/login').then(m => m.Login)
  }
];
