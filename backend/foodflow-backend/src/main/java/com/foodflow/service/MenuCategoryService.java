package com.foodflow.service;

import com.foodflow.dto.request.restaurant.CreateCategoryRequest;
import com.foodflow.dto.request.restaurant.UpdateCategoryRequest;
import com.foodflow.dto.response.restaurant.CategoryResponse;
import com.foodflow.entity.MenuCategory;
import com.foodflow.entity.Restaurant;
import com.foodflow.entity.User;
import com.foodflow.exception.RestaurantNotFoundException;
import com.foodflow.exception.UserNotFoundException;
import com.foodflow.repository.MenuCategoryRepository;
import com.foodflow.repository.RestaurantRepository;
import com.foodflow.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class MenuCategoryService {

    private final MenuCategoryRepository categoryRepository;
    private final RestaurantRepository restaurantRepository;
    private final UserRepository userRepository;

    public String createCategory(
            Long restaurantId,
            CreateCategoryRequest request,
            Authentication authentication) {

        User user = getAuthenticatedUser(authentication);

        Restaurant restaurant = restaurantRepository.findById(restaurantId)
                .orElseThrow(() ->
                        new RestaurantNotFoundException(
                                "Restaurant not found"
                        ));

        verifyRestaurantOwnership(restaurant, user);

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

    public String updateCategory(
            Long categoryId,
            UpdateCategoryRequest request,
            Authentication authentication) {

        User user = getAuthenticatedUser(authentication);

        MenuCategory category = categoryRepository.findById(categoryId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Category not found"
                        ));

        verifyRestaurantOwnership(
                category.getRestaurant(),
                user
        );

        category.setName(request.getName());

        categoryRepository.save(category);

        return "Category Updated Successfully";
    }

    public String deleteCategory(
            Long categoryId,
            Authentication authentication) {

        User user = getAuthenticatedUser(authentication);

        MenuCategory category = categoryRepository.findById(categoryId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Category not found"
                        ));

        verifyRestaurantOwnership(
                category.getRestaurant(),
                user
        );

        categoryRepository.delete(category);

        return "Category Deleted Successfully";
    }

    private User getAuthenticatedUser(
            Authentication authentication) {

        return userRepository
                .findByEmail(authentication.getName())
                .orElseThrow(() ->
                        new UserNotFoundException(
                                "User not found"
                        ));
    }

    private void verifyRestaurantOwnership(
            Restaurant restaurant,
            User user) {

        if (restaurant == null ||
                restaurant.getOwner() == null ||
                !restaurant.getOwner()
                        .getId()
                        .equals(user.getId())) {

            throw new RuntimeException(
                    "You are not authorized to manage this restaurant"
            );
        }
    }

}