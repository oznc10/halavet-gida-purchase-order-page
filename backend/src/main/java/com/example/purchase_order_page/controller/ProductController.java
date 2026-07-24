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

import com.example.purchase_order_page.dto.ProductDTO;
import com.example.purchase_order_page.entity.Product;
import com.example.purchase_order_page.service.IProductService;

@RestController
@RequestMapping("/api/products")
public class ProductController extends AbstractBaseController<Long, Product, ProductDTO> {

        public ProductController(IProductService service){
            super(service);
        }

        @Override
        @GetMapping
        public ResponseEntity<List<ProductDTO>> getAllRecords(){
            return super.getAllRecords();
        }

        @Override
        @GetMapping("/{id}")
        public ResponseEntity<ProductDTO> getRecordById(@PathVariable Long id){
            return super.getRecordById(id);
        }

        @Override
        @PostMapping
        public ResponseEntity<ProductDTO> createRecord(@Valid @RequestBody ProductDTO dto){
            return super.createRecord(dto);
        }

        @Override
        @PutMapping("/{id}")
        public ResponseEntity<ProductDTO> updateRecord(@PathVariable Long id, @Valid @RequestBody ProductDTO dto){
            return super.updateRecord(id, dto);
        }

        @Override
        @DeleteMapping("/{id}")
        public ResponseEntity<Void> deleteRecord(@PathVariable Long id) {
            return super.deleteRecord(id);
        }
}