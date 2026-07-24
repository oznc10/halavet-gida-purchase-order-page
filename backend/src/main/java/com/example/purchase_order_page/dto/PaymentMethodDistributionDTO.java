package com.example.purchase_order_page.dto;

import com.example.purchase_order_page.entity.PaymentMethod;

public record PaymentMethodDistributionDTO(
    PaymentMethod paymentMethod,
    Long orderCount) {
}
