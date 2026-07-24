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

import com.example.purchase_order_page.dto.StockDTO;
import com.example.purchase_order_page.entity.Stock;
import com.example.purchase_order_page.service.IStockService;

@RestController
@RequestMapping("/api/stocks")
public class StockController extends AbstractBaseController<Long, Stock, StockDTO> {

        public StockController(IStockService service){
            super(service);
        }

        @Override
        @GetMapping
        public ResponseEntity<List<StockDTO>> getAllRecords(){
            return super.getAllRecords();
        }

        @Override
        @GetMapping("/{id}")
        public ResponseEntity<StockDTO> getRecordById(@PathVariable Long id){
            return super.getRecordById(id);
        }

        @Override
        @PostMapping
        public ResponseEntity<StockDTO> createRecord(@Valid @RequestBody StockDTO dto){
            return super.createRecord(dto);
        }

        @Override
        @PutMapping("/{id}")
        public ResponseEntity<StockDTO> updateRecord(@PathVariable Long id, @Valid @RequestBody StockDTO dto){
            return super.updateRecord(id, dto);
        }

        @Override
        @DeleteMapping("/{id}")
        public ResponseEntity<Void> deleteRecord(@PathVariable Long id) {
            return super.deleteRecord(id);
        }
}