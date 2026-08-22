package com.foodflow.dto.response.cart;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;

@Data
@Builder
public class CartItemResponse {

    private Long menuItemId;

    private String name;

    private BigDecimal price;

    private Integer quantity;

    private BigDecimal subtotal;

}
