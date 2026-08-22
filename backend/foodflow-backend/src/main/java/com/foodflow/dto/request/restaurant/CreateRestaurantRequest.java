package com.foodflow.dto.request.restaurant;

import lombok.Data;

@Data
public class CreateRestaurantRequest {

    private String name;
    private String description;
    private String address;
    private String phone;
    private String imageUrl;

}
