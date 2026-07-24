package com.example.purchase_order_page.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.purchase_order_page.entity.Customer;
@Repository
public interface CustomerRepository extends JpaRepository<Customer,Long> {
    
}
