package com.example.purchase_order_page.mapper;
import com.example.purchase_order_page.entity.Supplier;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

import com.example.purchase_order_page.dto.SupplierDTO;

@Mapper(componentModel = "spring")
public interface SupplierMapper extends IEntityMapper<Supplier,SupplierDTO>{
public Supplier toEntity(SupplierDTO dto);
public SupplierDTO toDTO(Supplier supplier);
 @Mapping(target= "id",ignore = true)
public void updateEntityFromDto(SupplierDTO dto,@MappingTarget Supplier entity);

}