package com.example.purchase_order_page.dto;

import java.math.BigDecimal;

import jakarta.validation.constraints.NotBlank;

public record ProductDTO(
    Long id,
    @NotBlank(message = "Urun adi bos olamaz") String name,
    @NotBlank(message = "Kategori bos olamaz") String category,
    String unitType,
    Long stockId,
    Integer currentQuantity,
    Integer minThreshold,
    BigDecimal price) {

}
