package com.foodflow.controller;

import com.foodflow.dto.response.ApiResponse;
import com.foodflow.dto.response.restaurant.MenuItemResponse;
import com.foodflow.dto.response.restaurant.RestaurantMenuResponse;
import com.foodflow.service.MenuQueryService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/restaurants")
@RequiredArgsConstructor
@Tag(
        name = "Menu Search APIs",
        description = "Search, sort and paginate menu items"
)
public class MenuQueryController {

    private final MenuQueryService menuQueryService;

    @GetMapping("/{restaurantId}/menu")
    public RestaurantMenuResponse getMenu(
            @PathVariable Long restaurantId) {

        return menuQueryService.getRestaurantMenu(restaurantId);
    }

    @GetMapping("/{restaurantId}/menu/search")
    public ApiResponse<List<MenuItemResponse>> searchMenuItems(
            @PathVariable Long restaurantId,
            @RequestParam String keyword) {

        return new ApiResponse<>(
                true,
                "Menu items fetched successfully",
                menuQueryService.searchMenuItems(
                        restaurantId,
                        keyword
                )
        );
    }

    @GetMapping("/{restaurantId}/menu/page")
    public ApiResponse<Page<MenuItemResponse>> getRestaurantMenuPage(
            @PathVariable Long restaurantId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        Pageable pageable =
                PageRequest.of(page, size);

        return new ApiResponse<>(
                true,
                "Restaurant menu fetched successfully",
                menuQueryService.getRestaurantMenu(
                        restaurantId,
                        pageable
                )
        );
    }

    @GetMapping("/{restaurantId}/menu/sort")
    public ApiResponse<Page<MenuItemResponse>> sortMenu(
            @PathVariable Long restaurantId,
            @RequestParam String sort,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        Pageable pageable =
                PageRequest.of(page, size);

        return new ApiResponse<>(
                true,
                "Sorted menu fetched successfully",
                menuQueryService.getSortedMenu(
                        restaurantId,
                        sort,
                        pageable
                )
        );
    }

}