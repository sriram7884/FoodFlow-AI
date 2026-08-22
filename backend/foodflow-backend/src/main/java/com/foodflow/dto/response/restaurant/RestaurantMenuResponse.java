package com.foodflow.dto.response.restaurant;

import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@Builder
public class RestaurantMenuResponse {

    private String restaurantName;

    private List<CategoryResponse> categories;

}
