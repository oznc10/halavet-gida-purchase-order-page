package com.example.purchase_order_page.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import com.example.purchase_order_page.entity.Supplier;
@Repository
public interface SupplierRepository extends JpaRepository<Supplier,Long> {
    
}