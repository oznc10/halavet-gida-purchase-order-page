CREATE TABLE stock (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    product_id BIGINT NOT NULL UNIQUE,
    FOREIGN KEY (product_id) REFERENCES product(id),
    current_quantity BIGINT NOT NULL,
    min_threshold BIGINT NOT NULL
);