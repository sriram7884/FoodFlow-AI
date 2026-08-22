package com.foodflow.service;

import com.foodflow.dto.request.restaurant.CreateMenuItemRequest;
import com.foodflow.dto.request.restaurant.UpdateAvailabilityRequest;
import com.foodflow.dto.request.restaurant.UpdateMenuItemRequest;
import com.foodflow.dto.response.restaurant.MenuItemResponse;
import com.foodflow.entity.MenuCategory;
import com.foodflow.entity.MenuItem;
import com.foodflow.exception.MenuItemNotFoundException;
import com.foodflow.repository.MenuCategoryRepository;
import com.foodflow.repository.MenuItemRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class MenuItemService {

    private final MenuItemRepository menuItemRepository;
    private final MenuCategoryRepository menuCategoryRepository;

    public String createMenuItem(Long categoryId, CreateMenuItemRequest request) {

        MenuCategory category = menuCategoryRepository.findById(categoryId)
                .orElseThrow(() -> new RuntimeException("Category not found"));

        MenuItem menuItem = MenuItem.builder()
                .name(request.getName())
                .description(request.getDescription())
                .price(request.getPrice())
                .imageUrl(request.getImageUrl())
                .available(true)
                .category(category)
                .build();

        menuItemRepository.save(menuItem);

        return "Menu Item Created Successfully";
    }

    public List<MenuItemResponse> getMenuItems(Long categoryId) {

        List<MenuItem> menuItems = menuItemRepository.findByCategoryId(categoryId);

        return menuItems.stream()
                .map(this::mapToResponse)
                .toList();
    }

    public String updateMenuItem(Long itemId,
                                 UpdateMenuItemRequest request) {

        MenuItem item = menuItemRepository.findById(itemId)
                .orElseThrow(() ->
                        new MenuItemNotFoundException("Menu item not found"));

        item.setName(request.getName());
        item.setDescription(request.getDescription());
        item.setPrice(request.getPrice());
        item.setImageUrl(request.getImageUrl());
        item.setAvailable(request.isAvailable());

        menuItemRepository.save(item);

        return "Menu Item Updated Successfully";
    }

    public String deleteMenuItem(Long itemId) {

        MenuItem menuItem = menuItemRepository.findById(itemId)
                .orElseThrow(() ->
                        new MenuItemNotFoundException("Menu Item not found"));

        menuItemRepository.delete(menuItem);

        return "Menu Item Deleted Successfully";
    }

    public String updateAvailability(Long itemId,
                                     UpdateAvailabilityRequest request) {

        MenuItem menuItem = menuItemRepository.findById(itemId)
                .orElseThrow(() ->
                        new MenuItemNotFoundException("Menu Item not found"));

        menuItem.setAvailable(request.isAvailable());

        menuItemRepository.save(menuItem);

        return "Availability Updated Successfully";
    }

    public List<MenuItemResponse> searchMenuItems(Long restaurantId,
                                                  String keyword) {

        List<MenuItem> menuItems =
                menuItemRepository.findByCategoryRestaurantIdAndNameContainingIgnoreCaseAndAvailableTrue(
                        restaurantId,
                        keyword
                );

        return menuItems.stream()
                .map(this::mapToResponse)
                .toList();
    }

    private MenuItemResponse mapToResponse(MenuItem menuItem) {

        return MenuItemResponse.builder()
                .id(menuItem.getId())
                .name(menuItem.getName())
                .description(menuItem.getDescription())
                .price(menuItem.getPrice())
                .imageUrl(menuItem.getImageUrl())
                .build();
    }

}
