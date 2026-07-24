package com.example.purchase_order_page.entity;
import jakarta.persistence.*;
import lombok.*;
@Entity
@Table(name = "customer")
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class Customer implements ICommon<Customer,Long> {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(name = "name",nullable = false)
    private String name;
    @Column(name = "mail",nullable = false)
    private String mail;
    @Column(name = "phone",nullable = false)
    private String phone;
}
