 package com.example.purchase_order_page.dto;

import jakarta.validation.constraints.PositiveOrZero;

public record StockDTO(
    Long id,
    @PositiveOrZero(message = "Mevcut miktar negatif olamaz") int currentQuantity,
    @PositiveOrZero(message = "Minimum esik negatif olamaz") int minThreshold,
    Long productId,
    String productName) {
}