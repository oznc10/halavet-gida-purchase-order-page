package com.example.purchase_order_page.service;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;
import com.example.purchase_order_page.dto.StockDTO;
import com.example.purchase_order_page.entity.Product;
import com.example.purchase_order_page.entity.Stock;
import com.example.purchase_order_page.exception.ResourceNotFoundException;
import com.example.purchase_order_page.mapper.StockMapper;
import com.example.purchase_order_page.repository.ProductRepository;
import com.example.purchase_order_page.repository.StockRepository;
@Service
public class StockService extends AbstractBaseService<Long,Stock,StockDTO> implements IStockService {
    private StockRepository stockRepository;
    private ProductRepository productRepository;
    public StockService(StockRepository repository,StockMapper mapper,ProductRepository productRepository){
        super(repository,mapper);
        this.stockRepository = repository;
        this.productRepository = productRepository;
    }
    @Override
    @Transactional(readOnly = true)
        public List<StockDTO> getAllRecords() {
            List<Stock> stocks = stockRepository.findStockWithProducts();
            return stocks.stream().map(entityMapper::toDTO).collect(Collectors.toList());
        }
    @Override
    @Transactional(readOnly = false)
        public StockDTO createRecord(StockDTO dto) {
            if(dto.productId() == null){
                throw new IllegalArgumentException("Stock kaydi olusturmak icin productId zorunludur.");
            }
            Stock stock = entityMapper.toEntity(dto);
            Product product = productRepository.findById(dto.productId()).orElseThrow(() -> new ResourceNotFoundException("Product kaydi bulunamadi"));
            stock.setProduct(product);
            if(stock.getCurrentQuantity() < stock.getMinThreshold()){
                throw new IllegalArgumentException("Başlangıç stok miktarı, minimum eşikten düşük olamaz.");
            }
            Stock savedStock = jpaRepository.save(stock);
            return entityMapper.toDTO(savedStock);
        }
        @Override
        @Transactional(readOnly = false)
        public StockDTO updateRecord(Long id,StockDTO dto) {
            Stock existingEntity = jpaRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Verilen id'ye ait Stock kaydi bulunamadi: " + id));
            entityMapper.updateEntityFromDto(dto, existingEntity);
            if(dto.productId() != null){
                Product product = productRepository.findById(dto.productId()).orElseThrow(() -> new ResourceNotFoundException("Product kaydi bulunamadi"));
                existingEntity.setProduct(product);
            }
            if(existingEntity.getCurrentQuantity() < existingEntity.getMinThreshold()){
                throw new IllegalArgumentException("Başlangıç stok miktarı, minimum eşikten düşük olamaz.");
            }
            Stock savedEntity = jpaRepository.save(existingEntity);
            return entityMapper.toDTO(savedEntity);
        }
        @Override
        @Transactional(readOnly = false)
        public void deleteRecord(Long id) {
            Stock stock = jpaRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Boyle bir kayit bulunamadi."));
            Product product = stock.getProduct();
            jpaRepository.deleteById(id);
            if(product != null){
                productRepository.delete(product);
            }
        }
}
