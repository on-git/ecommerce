package com.ongit.ecommerce.product;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Repository;

@Repository
public class ProductRepository {

    private final JdbcClient jdbcClient;

    public ProductRepository(JdbcClient jdbcClient) {
        this.jdbcClient = jdbcClient;
    }

    public List<Product> findAll() {
        return jdbcClient.sql("SELECT id, name, price FROM products ORDER BY id")
                .query(Product.class)
                .list();
    }

    public Product create(String name, BigDecimal price) {
        // RETURNING: eklenen satırı (id dahil) aynı sorguda geri alır.
        return jdbcClient.sql("INSERT INTO products (name, price) VALUES (?, ?) RETURNING id, name, price")
                .param(name)
                .param(price)
                .query(Product.class)
                .single();
    }

    public Optional<Product> findById(long id) {
        return jdbcClient.sql("SELECT id, name, price FROM products WHERE id = ?")
                .param(id)
                .query(Product.class)
                .optional();
    }
}
