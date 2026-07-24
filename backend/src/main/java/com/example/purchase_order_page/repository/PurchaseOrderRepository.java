package com.example.purchase_order_page.repository;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import com.example.purchase_order_page.dto.PaymentMethodDistributionDTO;
import com.example.purchase_order_page.dto.SupplierDistributionDTO;
import com.example.purchase_order_page.entity.PurchaseOrder;
@Repository
public interface PurchaseOrderRepository extends JpaRepository<PurchaseOrder,Long> {
    @Query("SELECT po FROM PurchaseOrder po " +
    "JOIN FETCH po.product " +
    "JOIN FETCH po.supplier " + 
    "JOIN FETCH po.customer ")
    List<PurchaseOrder> findAllFilledPurchaseList();

    @Query("SELECT new com.example.purchase_order_page.dto.SupplierDistributionDTO(po.supplier.name, COUNT(po)) " +
           "FROM PurchaseOrder po " +
           "GROUP BY po.supplier.name")
    List<SupplierDistributionDTO> findOrderCountBySupplier();

    @Query("SELECT new com.example.purchase_order_page.dto.PaymentMethodDistributionDTO(po.paymentMethod, COUNT(po)) " +
           "FROM PurchaseOrder po " +
           "GROUP BY po.paymentMethod")
    List<PaymentMethodDistributionDTO> findOrderCountByPaymentMethod();
}
