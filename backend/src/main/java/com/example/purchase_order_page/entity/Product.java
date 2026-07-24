package com.example.purchase_order_page.entity;
import java.math.BigDecimal;

import jakarta.persistence.*;
import lombok.*;
@Entity
@Table(name = "product")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class Product implements ICommon<Product,Long> {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @OneToOne(mappedBy = "product",fetch = FetchType.LAZY)
    private Stock stock;
    @Column(name = "name",unique = true)
    private String name;
    @Column(name = "category")
    private String category;
    @Column(name = "unit_type")
    private String unitType;
    @Column(name = "price",precision = 19,scale = 2,nullable = false)
    private BigDecimal price;
}
