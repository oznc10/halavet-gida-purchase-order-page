package com.example.purchase_order_page.entity;
import lombok.*;
import jakarta.persistence.*;
@Entity
@Table(name = "stock")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Stock {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @OneToOne
    @JoinColumn(name = "product_id",referencedColumnName = "id",nullable = false)
    private Product product;
    @Column(name = "current_quantity",nullable = false)
    private int current_quantity;
    @Column(name = "min_threshold",nullable = false)
    private int min_threshold;
}
