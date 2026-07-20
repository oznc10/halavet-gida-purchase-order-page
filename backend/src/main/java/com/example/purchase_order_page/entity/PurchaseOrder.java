package com.example.purchase_order_page.entity;
import lombok.*;

import java.math.BigDecimal;

import jakarta.persistence.*;
@Entity
@Table(name = "purchase_order")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class PurchaseOrder {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne
    @JoinColumn(name = "supplier_id",referencedColumnName = "id")
    private Supplier supplier;
    @ManyToOne
    @JoinColumn(name = "customer_id",referencedColumnName = "id")
    private Customer customer;
    @ManyToOne
    @JoinColumn(name = "product_id",referencedColumnName = "id")
    private Product product;
    @Column(name = "order_quantity",nullable = false)
    private int quantity;
    @Column(name = "unit_price",precision = 19,scale = 2, nullable = false)
    private BigDecimal unitPrice;
    @Enumerated(EnumType.STRING)
    @Column(name = "payment_method",nullable = false)
    private PaymentMethod paymentMethod;
    @Enumerated(EnumType.STRING)
    @Column(name = "purchase_status",nullable = false)
    private PurchaseStatus purchaseStatus;
}
