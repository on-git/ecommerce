package com.ongit.ecommerce.product;

import java.math.BigDecimal;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record CreateProductRequest(
        @NotBlank @Size(max = 200) String name,
        // integer = 8: veritabanındaki NUMERIC(10, 2) sütununa sığan en büyük değer.
        @NotNull @DecimalMin("0") @Digits(integer = 8, fraction = 2) BigDecimal price) {
}
