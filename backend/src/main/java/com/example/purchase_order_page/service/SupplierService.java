package com.example.purchase_order_page.service;

import org.springframework.stereotype.Service;

import com.example.purchase_order_page.dto.SupplierDTO;
import com.example.purchase_order_page.entity.Supplier;
import com.example.purchase_order_page.mapper.SupplierMapper;
import com.example.purchase_order_page.repository.SupplierRepository;

@Service
public class SupplierService extends AbstractBaseService<Long,Supplier,SupplierDTO> implements ISupplierService {
    public SupplierService(SupplierRepository supplierRepository,SupplierMapper supplierMapper){
        super(supplierRepository,supplierMapper);
    }
}
