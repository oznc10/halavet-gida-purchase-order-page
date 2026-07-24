package com.example.purchase_order_page.service;

import org.springframework.stereotype.Service;

import com.example.purchase_order_page.dto.CustomerDTO;
import com.example.purchase_order_page.entity.Customer;
import com.example.purchase_order_page.mapper.CustomerMapper;
import com.example.purchase_order_page.repository.CustomerRepository;
@Service
public class CustomerService extends AbstractBaseService<Long,Customer,CustomerDTO> implements ICustomerService {
    public CustomerService(CustomerRepository repository,CustomerMapper mapper){
        super(repository,mapper);
    }
}
