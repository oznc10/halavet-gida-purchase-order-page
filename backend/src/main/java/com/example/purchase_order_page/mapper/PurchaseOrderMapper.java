package com.example.purchase_order_page.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

import com.example.purchase_order_page.dto.PurchaseOrderDTO;
import com.example.purchase_order_page.entity.PurchaseOrder;

@Mapper(componentModel = "spring")
public interface PurchaseOrderMapper extends IEntityMapper<PurchaseOrder,PurchaseOrderDTO>{
//totalPrice,supplierId,supplierName, productId,productName,customerId,customerName
   //totalPrice mapleyemiyoruz zaten.
    @Mapping(target = "supplier",ignore = true)
    @Mapping(target = "customer",ignore = true)
    @Mapping(target = "product",ignore = true)
    public PurchaseOrder toEntity(PurchaseOrderDTO dto);

    @Mapping(source = "supplier.id",target = "supplierId")
    @Mapping(source = "supplier.name",target = "supplierName")
    @Mapping(source = "product.id",target = "productId")
    @Mapping(source = "product.name",target = "productName")
    @Mapping(source = "customer.id",target = "customerId")
    @Mapping(source = "customer.name",target = "customerName")
    @Mapping(target = "totalPrice",expression = "java(purchaseOrder.getUnitPrice().multiply(java.math.BigDecimal.valueOf(purchaseOrder.getQuantity())))")
    public PurchaseOrderDTO toDTO(PurchaseOrder purchaseOrder);

    @Mapping(target = "supplier",ignore = true)
    @Mapping(target = "customer",ignore = true)
    @Mapping(target = "product",ignore = true)
     @Mapping(target= "id",ignore = true)
    public void updateEntityFromDto(PurchaseOrderDTO dto,@MappingTarget PurchaseOrder entity);

    


}
