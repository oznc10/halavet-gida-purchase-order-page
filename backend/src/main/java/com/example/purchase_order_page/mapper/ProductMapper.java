package com.example.purchase_order_page.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

import com.example.purchase_order_page.dto.ProductDTO;
import com.example.purchase_order_page.entity.Product;

@Mapper(componentModel = "spring")
public interface ProductMapper extends IEntityMapper<Product,ProductDTO> {
    //stock.id -> stock_id, stock.current_quantity -> current_quantity
    @Mapping(target = "stock",ignore = true)
    public Product toEntity(ProductDTO dto);
    
    @Mapping(source = "stock.id",target = "stockId")
    @Mapping(source = "stock.currentQuantity",target = "currentQuantity")
    @Mapping(source = "stock.minThreshold",target = "minThreshold")
    public ProductDTO toDTO(Product product);

     @Mapping(target = "stock", ignore = true)
      @Mapping(target= "id",ignore = true)
    public void updateEntityFromDto(ProductDTO dto,@MappingTarget Product entity);
                                                   
}
