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

import com.example.purchase_order_page.dto.CustomerDTO;
import com.example.purchase_order_page.entity.Customer;
import com.example.purchase_order_page.service.ICustomerService;

@RestController
@RequestMapping("/api/customers")
public class CustomerController extends AbstractBaseController<Long,Customer,CustomerDTO> {
    public CustomerController(ICustomerService service){
        super(service);
    }
     @Override
        @GetMapping
        public ResponseEntity<List<CustomerDTO>> getAllRecords(){
            return super.getAllRecords();
        }
        @Override
        @GetMapping("/{id}")
        public ResponseEntity<CustomerDTO> getRecordById(@PathVariable Long id){
            return super.getRecordById(id);
        }
        @Override
        @PostMapping
        public ResponseEntity<CustomerDTO> createRecord(@Valid @RequestBody CustomerDTO dto){
            return super.createRecord(dto);
        }
        @Override
        @PutMapping("/{id}")
        public ResponseEntity<CustomerDTO> updateRecord(@PathVariable Long id,@Valid @RequestBody CustomerDTO dto){
            return super.updateRecord(id,dto);
        }
        @Override
        @DeleteMapping("/{id}")
        public ResponseEntity<Void> deleteRecord(@PathVariable Long id) {
            return super.deleteRecord(id);
        }
}
