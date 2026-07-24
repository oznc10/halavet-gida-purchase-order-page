package com.example.purchase_order_page.mapper;

import org.mapstruct.MappingTarget;

public interface IEntityMapper<E,D> {
    D toDTO(E entity);
    E toEntity(D dto);
    void updateEntityFromDto(D dto,@MappingTarget E entity);
                                     //MappingTarget: Üzerine yazılacak nesne budur diyor.
   
}
