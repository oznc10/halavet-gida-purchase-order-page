package com.example.purchase_order_page.service;

import java.util.List;

import com.example.purchase_order_page.dto.PaymentMethodDistributionDTO;
import com.example.purchase_order_page.dto.PurchaseOrderDTO;
import com.example.purchase_order_page.dto.SupplierDistributionDTO;
import com.example.purchase_order_page.entity.PurchaseOrder;

public interface IPurchaseOrderService extends IBaseService<Long,PurchaseOrder,PurchaseOrderDTO> {
    List<SupplierDistributionDTO> getSupplierDistribution();
    List<PaymentMethodDistributionDTO> getPaymentMethodDistribution();
}

