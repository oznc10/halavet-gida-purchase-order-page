package com.example.purchase_order_page.entity;
import jakarta.persistence.*;
import lombok.*;
@Entity
@Table(name = "product")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @OneToOne(mappedBy = "product")
    private Stock stock;
    @Column(name = "name",unique = true)
    private String name;
    @Column(name = "category")
    private String category;
    @Column(name = "unit_type")
    private String unit_type;
}
