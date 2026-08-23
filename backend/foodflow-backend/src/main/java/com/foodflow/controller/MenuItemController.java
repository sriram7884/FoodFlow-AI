package com.foodflow.controller;

import com.foodflow.dto.request.restaurant.CreateMenuItemRequest;
import com.foodflow.dto.request.restaurant.UpdateAvailabilityRequest;
import com.foodflow.dto.request.restaurant.UpdateMenuItemRequest;
import com.foodflow.dto.response.restaurant.MenuItemResponse;
import com.foodflow.service.MenuItemService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/categories")
@RequiredArgsConstructor
@Tag(
        name = "Menu Item APIs",
        description = "Restaurant menu item management"
)
public class MenuItemController {

    private final MenuItemService menuItemService;

    @PostMapping("/{categoryId}/items")
    public String createMenuItem(
            @PathVariable Long categoryId,
            @RequestBody CreateMenuItemRequest request,
            Authentication authentication) {

        return menuItemService.createMenuItem(
                categoryId,
                request,
                authentication
        );
    }

    @PutMapping("/items/{itemId}")
    public String updateMenuItem(
            @PathVariable Long itemId,
            @RequestBody UpdateMenuItemRequest request,
            Authentication authentication) {

        return menuItemService.updateMenuItem(
                itemId,
                request,
                authentication
        );
    }

    @DeleteMapping("/items/{itemId}")
    public String deleteMenuItem(
            @PathVariable Long itemId,
            Authentication authentication) {

        return menuItemService.deleteMenuItem(
                itemId,
                authentication
        );
    }

    @PatchMapping("/items/{itemId}/availability")
    public String updateAvailability(
            @PathVariable Long itemId,
            @RequestBody UpdateAvailabilityRequest request,
            Authentication authentication) {

        return menuItemService.updateAvailability(
                itemId,
                request,
                authentication
        );
    }

    @GetMapping("/{categoryId}/items")
    public List<MenuItemResponse> getMenuItems(
            @PathVariable Long categoryId) {

        return menuItemService.getMenuItems(categoryId);
    }

}
