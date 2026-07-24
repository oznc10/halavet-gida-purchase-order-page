package com.example.purchase_order_page.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

import com.example.purchase_order_page.dto.CustomerDTO;
import com.example.purchase_order_page.dto.PurchaseOrderDTO;
import com.example.purchase_order_page.entity.Customer;
import com.example.purchase_order_page.entity.PurchaseOrder;

@Mapper(componentModel = "spring")
public interface CustomerMapper extends IEntityMapper<Customer,CustomerDTO> {
    public CustomerDTO toDTO(Customer customer);
    public Customer toEntity(CustomerDTO customerDTO);
     @Mapping(target= "id",ignore = true)
    public void updateEntityFromDto(CustomerDTO dto,@MappingTarget Customer entity);
}
