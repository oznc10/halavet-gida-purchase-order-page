 package com.example.purchase_order_page.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record SupplierDTO(
    Long id,
    @NotBlank(message = "Tedarikci adi bos olamaz") String name,
    @NotBlank(message = "Mail adresi bos olamaz") @Email(message = "Gecerli bir mail adresi giriniz") String mail,
    @NotBlank(message = "Telefon numarasi bos olamaz") String phone) {
}