package com.example.purchase_order_page.service;

import java.util.List;

public interface IBaseService<ID,E,D> {
    List<D> getAllRecords();
    D getRecordById(ID id);
    D createRecord(D dto);
    D updateRecord(ID id,D dto);
    void deleteRecord(ID id);    
}
