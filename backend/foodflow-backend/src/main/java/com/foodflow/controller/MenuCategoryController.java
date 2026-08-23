package com.foodflow.controller;

import com.foodflow.dto.request.restaurant.CreateCategoryRequest;
import com.foodflow.dto.request.restaurant.UpdateCategoryRequest;
import com.foodflow.dto.response.restaurant.CategoryResponse;
import com.foodflow.service.MenuCategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("api/restaurants")
@RequiredArgsConstructor
public class MenuCategoryController {

    private final MenuCategoryService menuCategoryService;

    @PostMapping("/{restaurantId}/categories")
    public String createCategory(
            @PathVariable Long restaurantId,
            @RequestBody CreateCategoryRequest request,
            Authentication authentication) {

        return menuCategoryService.createCategory(
                restaurantId,
                request,
                authentication
        );
    }

    @GetMapping("/{restaurantId}/categories")
    public List<CategoryResponse> getCategories(
            @PathVariable Long restaurantId) {

        return menuCategoryService.getCategories(restaurantId);
    }

    @PutMapping("/categories/{categoryId}")
    public String updateCategory(
            @PathVariable Long categoryId,
            @RequestBody UpdateCategoryRequest request,
            Authentication authentication) {

        return menuCategoryService.updateCategory(
                categoryId,
                request,
                authentication
        );
    }

    @DeleteMapping("/categories/{categoryId}")
    public String deleteCategory(
            @PathVariable Long categoryId,
            Authentication authentication) {

        return menuCategoryService.deleteCategory(
                categoryId,
                authentication
        );
    }

}
