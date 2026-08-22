package com.foodflow.dto.response.restaurant;

import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@Builder
public class CategoryResponse {

    private Long id;

    private String name;

    private List<MenuItemResponse> items;

}