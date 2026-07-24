package com.example.purchase_order_page.service;


import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

import com.example.purchase_order_page.dto.PaymentMethodDistributionDTO;
import com.example.purchase_order_page.dto.PurchaseOrderDTO;
import com.example.purchase_order_page.dto.SupplierDistributionDTO;
import com.example.purchase_order_page.entity.Customer;
import com.example.purchase_order_page.entity.Product;
import com.example.purchase_order_page.entity.PurchaseOrder;
import com.example.purchase_order_page.entity.Stock;
import com.example.purchase_order_page.entity.Supplier;
import com.example.purchase_order_page.exception.InsufficientStockException;
import com.example.purchase_order_page.exception.ResourceNotFoundException;
import com.example.purchase_order_page.mapper.PurchaseOrderMapper;
import com.example.purchase_order_page.repository.CustomerRepository;
import com.example.purchase_order_page.repository.ProductRepository;
import com.example.purchase_order_page.repository.PurchaseOrderRepository;
import com.example.purchase_order_page.repository.StockRepository;
import com.example.purchase_order_page.repository.SupplierRepository;
@Service
public class PurchaseOrderService extends AbstractBaseService<Long,PurchaseOrder,PurchaseOrderDTO> implements IPurchaseOrderService {
    private PurchaseOrderRepository purchaseOrderRepository;
    private SupplierRepository supplierRepository;
    private CustomerRepository customerRepository;
    private ProductRepository productRepository;
    private StockRepository stockRepository;
    public PurchaseOrderService(PurchaseOrderRepository repository,PurchaseOrderMapper mapper,SupplierRepository supplierRepository,CustomerRepository customerRepository,ProductRepository productRepository,StockRepository stockRepository)
        {
            super(repository,mapper);
            this.purchaseOrderRepository = repository;
            this.supplierRepository = supplierRepository;
            this.customerRepository = customerRepository;
            this.productRepository = productRepository;
            this.stockRepository = stockRepository;
        }
        @Override
        @Transactional(readOnly = true)
        public List<PurchaseOrderDTO> getAllRecords() {
            List<PurchaseOrder> purchaseOrders = purchaseOrderRepository.findAllFilledPurchaseList();
            return purchaseOrders.stream().map(entityMapper::toDTO).collect(Collectors.toList());
        }
        @Override
        @Transactional(readOnly = false)
        public PurchaseOrderDTO createRecord(PurchaseOrderDTO dto){ //buralar daha tutarlı yazılabilir,düzeltilmeli
            PurchaseOrder purchaseOrder = entityMapper.toEntity(dto);
            setRelatedEntities(purchaseOrder, dto);

            Stock stock = purchaseOrder.getProduct().getStock();
            if(stock == null){
                throw new ResourceNotFoundException("Bu ürüne ait stok kaydı bulunamadı");
            }
            int available = stock.getCurrentQuantity() - stock.getMinThreshold();
            if(dto.quantity() > available){
                throw new InsufficientStockException("Yetersiz stok. Bu üründen en fazla " + Math.max(available, 0) + " adet sipariş verebilirsiniz.");
            }
            stock.setCurrentQuantity(stock.getCurrentQuantity() - dto.quantity());
            stockRepository.save(stock);

            PurchaseOrder savedOrder = jpaRepository.save(purchaseOrder);
            return entityMapper.toDTO(savedOrder);
}
        @Override
        @Transactional(readOnly = false)
        public PurchaseOrderDTO updateRecord(Long id,PurchaseOrderDTO dto){
            PurchaseOrder existingEntity = jpaRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Verilen id'ye ait PurchaseOrder kaydi bulunamadi: " + id));

            Long oldProductId = existingEntity.getProduct().getId();
            int oldQuantity = existingEntity.getQuantity();

            entityMapper.updateEntityFromDto(dto, existingEntity);
            setRelatedEntities(existingEntity, dto);

            // a) Eski urunun stokunu geri ekle
            Product oldProduct = productRepository.findById(oldProductId).orElseThrow(() -> new ResourceNotFoundException("Hata! Product bulunamadi."));
            Stock oldStock = oldProduct.getStock();
            if(oldStock == null){
                throw new ResourceNotFoundException("Bu ürüne ait stok kaydı bulunamadı");
            }
            oldStock.setCurrentQuantity(oldStock.getCurrentQuantity() + oldQuantity);
            stockRepository.save(oldStock);

            // b) Yeni urunun stokunu kontrol edip dus
            Stock newStock = existingEntity.getProduct().getStock();
            if(newStock == null){
                throw new ResourceNotFoundException("Bu ürüne ait stok kaydı bulunamadı");
            }
            int available = newStock.getCurrentQuantity() - newStock.getMinThreshold();
            if(dto.quantity() > available){
                throw new InsufficientStockException("Yetersiz stok. Bu üründen en fazla " + Math.max(available, 0) + " adet sipariş verebilirsiniz.");
            }
            newStock.setCurrentQuantity(newStock.getCurrentQuantity() - dto.quantity());
            stockRepository.save(newStock);

            PurchaseOrder savedEntity = jpaRepository.save(existingEntity);
            return entityMapper.toDTO(savedEntity);
}
        @Override
        @Transactional(readOnly = false)
        public void deleteRecord(Long id) {
            PurchaseOrder existingEntity = jpaRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Verilen id'ye ait PurchaseOrder kaydi bulunamadi: " + id));

            Stock stock = existingEntity.getProduct().getStock();
            if(stock != null){
                stock.setCurrentQuantity(stock.getCurrentQuantity() + existingEntity.getQuantity());
                stockRepository.save(stock);
            }

            jpaRepository.deleteById(id);
        }
        //Helper metod
        private void setRelatedEntities(PurchaseOrder purchaseOrder,PurchaseOrderDTO dto){
            Supplier supplier = supplierRepository.findById(dto.supplierId()).orElseThrow(() -> new ResourceNotFoundException("Hata! Supplier bulunamadi."));
            Customer customer = customerRepository.findById(dto.customerId()).orElseThrow(() -> new ResourceNotFoundException("Hata! Customer bulunamadi."));
            Product product = productRepository.findById(dto.productId()).orElseThrow(() -> new ResourceNotFoundException("Hata! Product bulunamadi."));
            purchaseOrder.setSupplier(supplier);
            purchaseOrder.setCustomer(customer);
            purchaseOrder.setProduct(product);
        }
        @Override
        @Transactional(readOnly = true)
        public List<SupplierDistributionDTO> getSupplierDistribution() {
            return purchaseOrderRepository.findOrderCountBySupplier();
        }
        @Override
        @Transactional(readOnly = true)
        public List<PaymentMethodDistributionDTO> getPaymentMethodDistribution() {
            return purchaseOrderRepository.findOrderCountByPaymentMethod();
        }
}
