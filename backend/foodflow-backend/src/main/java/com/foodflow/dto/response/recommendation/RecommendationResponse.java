package com.foodflow.dto.response.recommendation;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;

@Data
@Builder
public class RecommendationResponse {

    private Long id;

    private String name;

    private String description;

    private BigDecimal price;

    private String imageUrl;

    private boolean available;

    private String categoryName;

    private String restaurantName;

    private Long restaurantId;

}