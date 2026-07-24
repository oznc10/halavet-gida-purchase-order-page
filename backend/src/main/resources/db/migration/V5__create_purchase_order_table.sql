CREATE TABLE purchase_order (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    supplier_id BIGINT NOT NULL,
    FOREIGN KEY (supplier_id) REFERENCES supplier(id),
    customer_id BIGINT NOT NULL,
    FOREIGN KEY (customer_id) REFERENCES customer(id),
    product_id BIGINT NOT NULL,
    FOREIGN KEY (product_id) REFERENCES product(id),
    order_quantity BIGINT NOT NULL,
    order_date DATE NOT NULL,
    unit_price DECIMAL(19,2) NOT NULL,
    payment_method VARCHAR(20) NOT NULL,
    CONSTRAINT chk_payment_method CHECK(payment_method IN ('CASH','CREDIT_CARD')),
    purchase_status VARCHAR(20) NOT NULL ,
    CONSTRAINT chk_status CHECK(purchase_status IN ('PENDING','APPROVED','DELIVERED','CANCELLED'))
);