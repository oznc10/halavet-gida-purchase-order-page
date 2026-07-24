package com.example.purchase_order_page.exception;
public class InsufficientStockException extends RuntimeException{
public InsufficientStockException(String msg){
    super(msg);
}
}