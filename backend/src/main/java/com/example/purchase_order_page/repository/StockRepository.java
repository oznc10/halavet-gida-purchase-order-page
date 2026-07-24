package com.example.purchase_order_page.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import com.example.purchase_order_page.entity.Stock;
@Repository
public interface StockRepository extends JpaRepository<Stock,Long> {
    @Query("SELECT s FROM Stock s " +
    "JOIN FETCH s.product "
    )
    List<Stock> findStockWithProducts();

    Optional<Stock> findByProduct_Id(Long productId);
}
