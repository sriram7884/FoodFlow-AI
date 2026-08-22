package com.foodflow.service;

import com.foodflow.dto.request.restaurant.CreateCategoryRequest;
import com.foodflow.dto.request.restaurant.UpdateCategoryRequest;
import com.foodflow.dto.response.restaurant.CategoryResponse;
import com.foodflow.entity.MenuCategory;
import com.foodflow.entity.Restaurant;
import com.foodflow.exception.RestaurantNotFoundException;
import com.foodflow.repository.MenuCategoryRepository;
import com.foodflow.repository.RestaurantRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class MenuCategoryService {

    private final MenuCategoryRepository categoryRepository;
    private final RestaurantRepository restaurantRepository;

    public String createCategory(Long restaurantId, CreateCategoryRequest request) {

        Restaurant restaurant = restaurantRepository.findById(restaurantId)
                .orElseThrow(() ->
                        new RestaurantNotFoundException("Restaurant not found"));

        MenuCategory category = MenuCategory.builder()
                .name(request.getName())
                .restaurant(restaurant)
                .build();

        categoryRepository.save(category);

        return "Category Created Successfully";
    }

    public List<CategoryResponse> getCategories(Long restaurantId) {

        return categoryRepository.findByRestaurantId(restaurantId)
                .stream()
                .map(category -> CategoryResponse.builder()
                        .id(category.getId())
                        .name(category.getName())
                        .items(List.of())
                        .build())
                .toList();

    }

    public String updateCategory(Long categoryId,
                                 UpdateCategoryRequest request) {

        MenuCategory category = categoryRepository.findById(categoryId)
                .orElseThrow(() ->
                        new RuntimeException("Category not found"));

        category.setName(request.getName());

        categoryRepository.save(category);

        return "Category Updated Successfully";
    }

    public String deleteCategory(Long categoryId) {

        MenuCategory category = categoryRepository.findById(categoryId)
                .orElseThrow(() ->
                        new RuntimeException("Category not found"));

        categoryRepository.delete(category);

        return "Category Deleted Successfully";
    }
}