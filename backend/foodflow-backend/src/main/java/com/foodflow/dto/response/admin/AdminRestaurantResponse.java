package com.foodflow.dto.response.admin;

import com.foodflow.entity.RestaurantStatus;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class AdminRestaurantResponse {

    private Long id;

    private String name;

    private String description;

    private String address;

    private String phone;

    private String imageUrl;

    private boolean active;

    private RestaurantStatus status;

    private Long ownerId;

    private String ownerName;

    private String ownerEmail;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;
}
