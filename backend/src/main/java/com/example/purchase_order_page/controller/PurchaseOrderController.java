package com.example.purchase_order_page.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;

import com.example.purchase_order_page.dto.PaymentMethodDistributionDTO;
import com.example.purchase_order_page.dto.PurchaseOrderDTO;
import com.example.purchase_order_page.dto.SupplierDistributionDTO;
import com.example.purchase_order_page.entity.PurchaseOrder;
import com.example.purchase_order_page.service.IPurchaseOrderService;

@RestController
@RequestMapping("/api/purchase-orders")
public class PurchaseOrderController extends AbstractBaseController<Long, PurchaseOrder, PurchaseOrderDTO> {

        public PurchaseOrderController(IPurchaseOrderService service){
            super(service);
        }

        @Override
        @GetMapping
        public ResponseEntity<List<PurchaseOrderDTO>> getAllRecords(){
            return super.getAllRecords();
        }

        @Override
        @GetMapping("/{id}")
        public ResponseEntity<PurchaseOrderDTO> getRecordById(@PathVariable Long id){
            return super.getRecordById(id);
        }

        @Override
        @PostMapping
        public ResponseEntity<PurchaseOrderDTO> createRecord(@Valid @RequestBody PurchaseOrderDTO dto){
            return super.createRecord(dto);
        }

        @Override
        @PutMapping("/{id}")
        public ResponseEntity<PurchaseOrderDTO> updateRecord(@PathVariable Long id, @Valid @RequestBody PurchaseOrderDTO dto){
            return super.updateRecord(id, dto);
        }

        @Override
        @DeleteMapping("/{id}")
        public ResponseEntity<Void> deleteRecord(@PathVariable Long id) {
            return super.deleteRecord(id);
        }

        @GetMapping("/stats/by-supplier")
        public ResponseEntity<List<SupplierDistributionDTO>> getSupplierDistribution() {
            return ResponseEntity.ok(((IPurchaseOrderService) baseService).getSupplierDistribution());
        }

        @GetMapping("/stats/by-payment-method")
        public ResponseEntity<List<PaymentMethodDistributionDTO>> getPaymentMethodDistribution() {
            return ResponseEntity.ok(((IPurchaseOrderService) baseService).getPaymentMethodDistribution());
        }
}