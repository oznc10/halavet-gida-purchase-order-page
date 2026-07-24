    package com.example.purchase_order_page.mapper;

    import org.mapstruct.Mapper;
    import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

import com.example.purchase_order_page.dto.StockDTO;
    import com.example.purchase_order_page.entity.Stock;

    @Mapper(componentModel = "spring")
    public interface StockMapper extends IEntityMapper<Stock,StockDTO> {
        //productId,productName-> dto'da bulunan alanlar
        @Mapping(target = "product",ignore = true)
        public Stock toEntity(StockDTO dto);

        @Mapping(source = "product.id",target = "productId")
        @Mapping(source = "product.name",target = "productName")
        public StockDTO toDTO(Stock stock);

        @Mapping(target = "product", ignore = true)
         @Mapping(target= "id",ignore = true)
        public void updateEntityFromDto(StockDTO dto,@MappingTarget Stock entity);

    }
