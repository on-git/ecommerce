package com.ongit.ecommerce.product;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.flywaydb.core.Flyway;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.test.json.JsonCompareMode;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

@SpringBootTest
@AutoConfigureMockMvc
@Transactional // Her testin veri değişikliği test bitince geri alınır.
class ProductApiTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private JdbcClient jdbcClient;

    @Autowired
    private Flyway flyway;

    @BeforeEach
    void requireTestDatabase() {
        // Yanlış ayarla geliştirme verisine dokunulmasını engeller.
        String database = jdbcClient.sql("SELECT current_database()")
                .query(String.class)
                .single();
        assertThat(database).endsWith("_test");
    }

    @Test
    void returnsSampleProductsOrderedById() throws Exception {
        // Güncellenen satırın fiziksel yeri değişebilir; sıra yine id'ye göre olmalı.
        jdbcClient.sql("UPDATE products SET name = name WHERE name = 'Süt 1 L'").update();

        mockMvc.perform(get("/api/products"))
                .andExpect(status().isOk())
                .andExpect(content().json("""
                        [
                          {"id": 1, "name": "Süt 1 L", "price": 42.50},
                          {"id": 2, "name": "Ekmek", "price": 15.00},
                          {"id": 3, "name": "Yumurta 10'lu", "price": 74.90}
                        ]
                        """, JsonCompareMode.STRICT));
    }

    @Test
    void returnsEmptyListWhenThereAreNoProducts() throws Exception {
        jdbcClient.sql("DELETE FROM products").update();

        mockMvc.perform(get("/api/products"))
                .andExpect(status().isOk())
                .andExpect(content().json("[]", JsonCompareMode.STRICT));
    }

    @Test
    void returnsSingleProductById() throws Exception {
        mockMvc.perform(get("/api/products/2"))
                .andExpect(status().isOk())
                .andExpect(content().json("""
                        {"id": 2, "name": "Ekmek", "price": 15.00}
                        """, JsonCompareMode.STRICT));
    }

    @Test
    void returnsNotFoundForUnknownProductId() throws Exception {
        mockMvc.perform(get("/api/products/999999"))
                .andExpect(status().isNotFound());
    }

    @Test
    void runningMigrationsAgainDoesNothing() {
        assertThat(flyway.migrate().migrationsExecuted).isZero();
    }
}
