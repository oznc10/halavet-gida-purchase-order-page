package com.example.purchase_order_page.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.purchase_order_page.dto.ProductDTO;
import com.example.purchase_order_page.entity.Product;
import com.example.purchase_order_page.entity.Stock;
import com.example.purchase_order_page.exception.ResourceNotFoundException;
import com.example.purchase_order_page.mapper.ProductMapper;
import com.example.purchase_order_page.repository.ProductRepository;
import com.example.purchase_order_page.repository.StockRepository;
@Service
public class ProductService extends AbstractBaseService<Long,Product,ProductDTO> implements IProductService {
    private ProductRepository productRepository;
    private StockRepository stockRepository;
    public ProductService(ProductRepository repository,ProductMapper mapper,StockRepository stockRepository){
        super(repository,mapper);
        this.productRepository = repository;
        this.stockRepository = stockRepository;
    }
    @Override
    @Transactional(readOnly = true)
    public List<ProductDTO> getAllRecords() {
        List<Product> products = productRepository.findAllWithStock();
        return products.stream().map(entityMapper::toDTO).collect(Collectors.toList());
    }
    @Override
    @Transactional(readOnly = false)
    public ProductDTO createRecord(ProductDTO dto) {
        int currentQuantity = dto.currentQuantity() != null ? dto.currentQuantity() : 0;
        int minThreshold = dto.minThreshold() != null ? dto.minThreshold() : 0;
        if(currentQuantity < 1){
            throw new IllegalArgumentException("Başlangıç stok miktarı en az 1 olmalıdır.");
        }
        if(currentQuantity < minThreshold){
            throw new IllegalArgumentException("Başlangıç stok miktarı, minimum eşikten düşük olamaz.");
        }

        Product product = entityMapper.toEntity(dto);
        Product savedProduct = jpaRepository.save(product);

        Stock stock = new Stock();
        stock.setCurrentQuantity(currentQuantity);
        stock.setMinThreshold(minThreshold);
        stock.setProduct(savedProduct);
        Stock savedStock = stockRepository.save(stock);
        //Bir sürü nesnemiz olsaydı bunları atamak için yardımcı method yazıp onu kullanırdık.

        savedProduct.setStock(savedStock);
        return entityMapper.toDTO(savedProduct);
    }
    @Override
    @Transactional(readOnly = false)
    public void deleteRecord(Long id) {
        if(!jpaRepository.existsById(id)){
            throw new ResourceNotFoundException("Boyle bir kayit bulunamadi.");
        }
        stockRepository.findByProduct_Id(id).ifPresent(stock -> stockRepository.delete(stock));
        jpaRepository.deleteById(id);
    }
}
