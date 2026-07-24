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

import com.example.purchase_order_page.dto.SupplierDTO;
import com.example.purchase_order_page.entity.Supplier;
import com.example.purchase_order_page.service.ISupplierService;
@RestController
@RequestMapping("/api/suppliers")

public class SupplierController extends AbstractBaseController<Long,Supplier,SupplierDTO> {
        public SupplierController(ISupplierService service){
            super(service);
        }
        @Override
        @GetMapping
        public ResponseEntity<List<SupplierDTO>> getAllRecords(){
            return super.getAllRecords();
        }
        @Override
        @GetMapping("/{id}")
        public ResponseEntity<SupplierDTO> getRecordById(@PathVariable Long id){
            return super.getRecordById(id);
        }
        @Override
        @PostMapping
        public ResponseEntity<SupplierDTO> createRecord(@Valid @RequestBody SupplierDTO dto){
            return super.createRecord(dto);
        }
        @Override
        @PutMapping("/{id}")
        public ResponseEntity<SupplierDTO> updateRecord(@PathVariable Long id,@Valid @RequestBody SupplierDTO dto){
            return super.updateRecord(id,dto);
        }
        @Override
        @DeleteMapping("/{id}")
        public ResponseEntity<Void> deleteRecord(@PathVariable Long id) {
            return super.deleteRecord(id);
        }
}
