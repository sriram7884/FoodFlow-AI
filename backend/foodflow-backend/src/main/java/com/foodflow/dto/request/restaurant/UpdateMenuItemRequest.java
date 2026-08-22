package com.foodflow.dto.request.restaurant;

import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
public class UpdateMenuItemRequest {

    private String name;

    private String description;

    private BigDecimal price;

    private String imageUrl;

    private boolean available;


}
