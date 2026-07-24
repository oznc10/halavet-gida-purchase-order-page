package com.example.purchase_order_page.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

import com.example.purchase_order_page.entity.PaymentMethod;
import com.example.purchase_order_page.entity.PurchaseStatus;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record PurchaseOrderDTO (
    Long id,
    @Positive(message = "Siparis miktari sifirdan buyuk olmalidir") int quantity,
    @NotNull(message = "Birim fiyat bos olamaz") @Positive(message = "Birim fiyat sifirdan buyuk olmalidir") BigDecimal unitPrice,
    BigDecimal totalPrice,
    @NotNull(message = "Odeme yontemi bos olamaz") PaymentMethod paymentMethod,
    @NotNull(message = "Siparis durumu bos olamaz") PurchaseStatus purchaseStatus,
    @NotNull(message = "Siparis tarihi bos olamaz") LocalDate orderDate,
    @NotNull(message = "Tedarikci secimi zorunludur") Long supplierId,
    String supplierName,
    @NotNull(message = "Urun secimi zorunludur") Long productId,
    String productName,
    @NotNull(message = "Musteri secimi zorunludur") Long customerId,
    String customerName){

    }

    

