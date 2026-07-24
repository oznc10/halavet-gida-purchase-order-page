package com.example.purchase_order_page.service;
import java.util.List;
import java.util.stream.Collectors;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Service;
import com.example.purchase_order_page.entity.ICommon;
import com.example.purchase_order_page.exception.ResourceNotFoundException;
import com.example.purchase_order_page.mapper.IEntityMapper;
import org.springframework.transaction.annotation.Transactional;
@Transactional
@Service
public abstract class AbstractBaseService<ID,E extends ICommon<E,ID>,D> implements IBaseService<ID,E,D> {
    protected JpaRepository<E,ID> jpaRepository; // UnitOfWork yerine geçiyor.
    protected IEntityMapper <E,D> entityMapper;
    public AbstractBaseService(JpaRepository<E,ID> jpaRepository,IEntityMapper <E,D> entityMapper){
        this.jpaRepository = jpaRepository;
        this.entityMapper = entityMapper;
    }
    @Override
    @Transactional(readOnly= true)
    public List<D> getAllRecords() {
        List<E> entityList = jpaRepository.findAll();
        List<D> dtoList = entityList.stream().map(entityMapper::toDTO).collect(Collectors.toList());
        return dtoList;
    }
    @Override
    @Transactional(readOnly= true)
    public D getRecordById(ID id) {
        E entity = jpaRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Resource not founded."));
        D result = entityMapper.toDTO(entity);
        return result;
    }
    @Override
    @Transactional(readOnly = false)
    public D createRecord(D dto) {
        E entity = entityMapper.toEntity(dto);
        E savedEntity = jpaRepository.save(entity);
        return entityMapper.toDTO(savedEntity);
}
    @Override
    @Transactional(readOnly = false)
    public D updateRecord(ID id,D dto) { // id'deki kaydı buluyoz,parametredeki dto'nun değerlerini bu kayda aktarıyoz.
        E existingEntity = jpaRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Verilen id'ye ait Entity kaydi bulunamadi: " + id));
        entityMapper.updateEntityFromDto(dto, existingEntity);//Sıfırdan nesne oluşturmak yerine dönüşüm yaptık.
        E savedEntity = jpaRepository.save(existingEntity);
        return entityMapper.toDTO(savedEntity);
    }
    @Override
    @Transactional(readOnly = false)
    public void deleteRecord(ID id) {
        if(!jpaRepository.existsById(id)){
            throw new ResourceNotFoundException("Boyle bir kayit bulunamadi.");
        }
        jpaRepository.deleteById(id);
    }
}
