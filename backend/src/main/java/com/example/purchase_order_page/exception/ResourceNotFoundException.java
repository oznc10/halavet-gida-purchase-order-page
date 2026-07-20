package com.example.purchase_order_page.exception;
public class ResourceNotFoundException extends RuntimeException{
//Custom Exception class'ımız bu class.
public ResourceNotFoundException(String msg){
    super(msg);
}
}