package com.example.purchase_order_page.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;

public interface IBaseController<ID,D> {
    ResponseEntity<List<D>> getAllRecords();
    ResponseEntity<D> getRecordById(ID id);
    ResponseEntity<D> createRecord(D dto);
    ResponseEntity<D> updateRecord(ID id,D dto);
    ResponseEntity<Void> deleteRecord(ID id);
    //ResponseEntity : Hem status code,hem http header'ları,hem de yanıt body'si içeren class.
}
