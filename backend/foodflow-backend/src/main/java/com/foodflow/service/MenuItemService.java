package com.foodflow.service;

import com.foodflow.dto.request.restaurant.CreateMenuItemRequest;
import com.foodflow.dto.request.restaurant.UpdateAvailabilityRequest;
import com.foodflow.dto.request.restaurant.UpdateMenuItemRequest;
import com.foodflow.dto.response.restaurant.MenuItemResponse;
import com.foodflow.entity.MenuCategory;
import com.foodflow.entity.MenuItem;
import com.foodflow.entity.Restaurant;
import com.foodflow.entity.User;
import com.foodflow.exception.MenuItemNotFoundException;
import com.foodflow.exception.UserNotFoundException;
import com.foodflow.repository.MenuCategoryRepository;
import com.foodflow.repository.MenuItemRepository;
import com.foodflow.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class MenuItemService {

    private final MenuItemRepository menuItemRepository;
    private final MenuCategoryRepository menuCategoryRepository;
    private final UserRepository userRepository;

    public String createMenuItem(
            Long categoryId,
            CreateMenuItemRequest request,
            Authentication authentication) {

        User user = getAuthenticatedUser(authentication);

        MenuCategory category = menuCategoryRepository.findById(categoryId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Category not found"
                        ));

        verifyRestaurantOwnership(
                category.getRestaurant(),
                user
        );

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

    public List<MenuItemResponse> getMenuItems(
            Long categoryId) {

        List<MenuItem> menuItems =
                menuItemRepository.findByCategoryId(categoryId);

        return menuItems.stream()
                .map(this::mapToResponse)
                .toList();
    }

    public String updateMenuItem(
            Long itemId,
            UpdateMenuItemRequest request,
            Authentication authentication) {

        User user = getAuthenticatedUser(authentication);

        MenuItem item = menuItemRepository.findById(itemId)
                .orElseThrow(() ->
                        new MenuItemNotFoundException(
                                "Menu item not found"
                        ));

        verifyRestaurantOwnership(
                item.getCategory().getRestaurant(),
                user
        );

        item.setName(request.getName());
        item.setDescription(request.getDescription());
        item.setPrice(request.getPrice());
        item.setImageUrl(request.getImageUrl());
        item.setAvailable(request.isAvailable());

        menuItemRepository.save(item);

        return "Menu Item Updated Successfully";
    }

    public String deleteMenuItem(
            Long itemId,
            Authentication authentication) {

        User user = getAuthenticatedUser(authentication);

        MenuItem menuItem = menuItemRepository.findById(itemId)
                .orElseThrow(() ->
                        new MenuItemNotFoundException(
                                "Menu Item not found"
                        ));

        verifyRestaurantOwnership(
                menuItem.getCategory().getRestaurant(),
                user
        );

        menuItemRepository.delete(menuItem);

        return "Menu Item Deleted Successfully";
    }

    public String updateAvailability(
            Long itemId,
            UpdateAvailabilityRequest request,
            Authentication authentication) {

        User user = getAuthenticatedUser(authentication);

        MenuItem menuItem = menuItemRepository.findById(itemId)
                .orElseThrow(() ->
                        new MenuItemNotFoundException(
                                "Menu Item not found"
                        ));

        verifyRestaurantOwnership(
                menuItem.getCategory().getRestaurant(),
                user
        );

        menuItem.setAvailable(
                request.isAvailable()
        );

        menuItemRepository.save(menuItem);

        return "Availability Updated Successfully";
    }

    public List<MenuItemResponse> searchMenuItems(
            Long restaurantId,
            String keyword) {

        List<MenuItem> menuItems =
                menuItemRepository
                        .findByCategoryRestaurantIdAndNameContainingIgnoreCaseAndAvailableTrue(
                                restaurantId,
                                keyword
                        );

        return menuItems.stream()
                .map(this::mapToResponse)
                .toList();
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

    private MenuItemResponse mapToResponse(
            MenuItem menuItem) {

        return MenuItemResponse.builder()
                .id(menuItem.getId())
                .name(menuItem.getName())
                .description(menuItem.getDescription())
                .price(menuItem.getPrice())
                .imageUrl(menuItem.getImageUrl())
                .build();
    }

}
