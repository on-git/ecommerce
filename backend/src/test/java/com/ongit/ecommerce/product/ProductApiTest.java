package com.ongit.ecommerce.product;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.net.URI;
import java.util.stream.Stream;

import org.flywaydb.core.Flyway;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.MethodSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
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
    void createsProductAndItCanBeReadById() throws Exception {
        String location = mockMvc.perform(post("/api/products")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"name": "Peynir", "price": 99.9}
                                """))
                .andExpect(status().isCreated())
                .andExpect(header().exists("Location"))
                .andExpect(jsonPath("$.id").isNumber())
                .andExpect(jsonPath("$.name").value("Peynir"))
                .andExpect(jsonPath("$.price").value(99.90))
                .andReturn()
                .getResponse()
                .getHeader("Location");

        mockMvc.perform(get(URI.create(location)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Peynir"));
        assertThat(productCount()).isEqualTo(4);
    }

    @Test
    void acceptsBoundaryValues() throws Exception {
        String longestName = "a".repeat(200);

        mockMvc.perform(post("/api/products")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\": \"" + longestName + "\", \"price\": 0}"))
                .andExpect(status().isCreated());
        mockMvc.perform(post("/api/products")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\": \"En pahalı\", \"price\": 99999999.99}"))
                .andExpect(status().isCreated());
    }

    static Stream<String> invalidRequests() {
        return Stream.of(
                "{\"name\": \"\", \"price\": 10}",
                "{\"name\": \"   \", \"price\": 10}",
                "{\"price\": 10}",
                "{\"name\": \"" + "a".repeat(201) + "\", \"price\": 10}",
                "{\"name\": \"Peynir\"}",
                "{\"name\": \"Peynir\", \"price\": null}",
                "{\"name\": \"Peynir\", \"price\": -1}",
                "{\"name\": \"Peynir\", \"price\": 1.234}",
                "{\"name\": \"Peynir\", \"price\": 100000000}",
                "{\"name\": \"Peynir\", \"price\": \"abc\"}",
                "{bozuk json");
    }

    @ParameterizedTest
    @MethodSource("invalidRequests")
    void rejectsInvalidRequestWithoutWritingToDatabase(String body) throws Exception {
        mockMvc.perform(post("/api/products")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isBadRequest());

        assertThat(productCount()).isEqualTo(3);
    }

    private int productCount() {
        return jdbcClient.sql("SELECT count(*) FROM products")
                .query(Integer.class)
                .single();
    }

    @Test
    void runningMigrationsAgainDoesNothing() {
        assertThat(flyway.migrate().migrationsExecuted).isZero();
    }
}
