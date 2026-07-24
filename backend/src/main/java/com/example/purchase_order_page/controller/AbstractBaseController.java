package com.example.purchase_order_page.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import com.example.purchase_order_page.service.IBaseService;

public abstract class AbstractBaseController<ID,E,D> implements IBaseController<ID,D> {
    protected IBaseService<ID,E,D> baseService;
    public AbstractBaseController(IBaseService<ID,E,D> baseService){
        this.baseService = baseService;
    }
    @Override
    public ResponseEntity<List<D>> getAllRecords() {
        List<D> allRecords = baseService.getAllRecords();
        return ResponseEntity.ok(allRecords);
    }
    @Override
    public ResponseEntity<D> getRecordById(ID id){
        D record = baseService.getRecordById(id);
        return ResponseEntity.ok(record);
    }
    @Override
    public ResponseEntity<D> createRecord(D dto) {
        D result = baseService.createRecord(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(result);
    }
    @Override
    public ResponseEntity<D> updateRecord(ID id,D dto) {
        D updatedRecord = baseService.updateRecord(id, dto);
        return ResponseEntity.ok(updatedRecord);
    }
    @Override
    public ResponseEntity<Void> deleteRecord(ID id) {
        baseService.deleteRecord(id);
        return ResponseEntity.noContent().build();
    }
}
