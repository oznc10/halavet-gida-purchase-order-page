package com.example.purchase_order_page.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.example.purchase_order_page.entity.Product;
@Repository
public interface ProductRepository extends JpaRepository<Product,Long> {
    @Query("SELECT p FROM Product p LEFT JOIN FETCH p.stock")
    List<Product> findAllWithStock();
}
