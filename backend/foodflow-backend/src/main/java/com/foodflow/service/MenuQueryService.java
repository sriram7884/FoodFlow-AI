package com.foodflow.service;

import com.foodflow.dto.response.restaurant.CategoryResponse;
import com.foodflow.dto.response.restaurant.MenuItemResponse;
import com.foodflow.dto.response.restaurant.RestaurantMenuResponse;
import com.foodflow.entity.MenuCategory;
import com.foodflow.entity.MenuItem;
import com.foodflow.entity.Restaurant;
import com.foodflow.entity.RestaurantStatus;
import com.foodflow.exception.RestaurantNotFoundException;
import com.foodflow.repository.MenuCategoryRepository;
import com.foodflow.repository.MenuItemRepository;
import com.foodflow.repository.RestaurantRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class MenuQueryService {

    private final RestaurantRepository restaurantRepository;
    private final MenuCategoryRepository categoryRepository;
    private final MenuItemRepository menuItemRepository;

    public RestaurantMenuResponse getRestaurantMenu(Long restaurantId) {

        Restaurant restaurant = restaurantRepository
                .findByIdAndStatus(
                        restaurantId,
                        RestaurantStatus.APPROVED
                )
                .orElseThrow(() ->
                        new RestaurantNotFoundException(
                                "Restaurant not found"
                        ));

        List<MenuCategory> categories =
                categoryRepository.findByRestaurantId(restaurantId);

        List<CategoryResponse> categoryResponses =
                categories.stream()
                        .map(category -> {

                            List<MenuItem> items =
                                    menuItemRepository
                                            .findByCategoryIdAndAvailableTrue(
                                                    category.getId()
                                            );

                            List<MenuItemResponse> itemResponses =
                                    items.stream()
                                            .map(this::mapToResponse)
                                            .toList();

                            return CategoryResponse.builder()
                                    .id(category.getId())
                                    .name(category.getName())
                                    .items(itemResponses)
                                    .build();

                        })
                        .toList();

        return RestaurantMenuResponse.builder()
                .restaurantName(restaurant.getName())
                .categories(categoryResponses)
                .build();
    }

    public List<MenuItemResponse> searchMenuItems(
            Long restaurantId,
            String keyword) {

        restaurantRepository
                .findByIdAndStatus(
                        restaurantId,
                        RestaurantStatus.APPROVED
                )
                .orElseThrow(() ->
                        new RestaurantNotFoundException(
                                "Restaurant not found"
                        ));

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

    public Page<MenuItemResponse> getRestaurantMenu(
            Long restaurantId,
            Pageable pageable) {

        restaurantRepository
                .findByIdAndStatus(
                        restaurantId,
                        RestaurantStatus.APPROVED
                )
                .orElseThrow(() ->
                        new RestaurantNotFoundException(
                                "Restaurant not found"
                        ));

        Page<MenuItem> menuItems =
                menuItemRepository
                        .findByCategoryRestaurantIdAndAvailableTrue(
                                restaurantId,
                                pageable
                        );

        return menuItems.map(this::mapToResponse);
    }

    public Page<MenuItemResponse> getSortedMenu(
            Long restaurantId,
            String sort,
            Pageable pageable) {

        restaurantRepository
                .findByIdAndStatus(
                        restaurantId,
                        RestaurantStatus.APPROVED
                )
                .orElseThrow(() ->
                        new RestaurantNotFoundException(
                                "Restaurant not found"
                        ));

        Page<MenuItem> menuItems;

        switch (sort.toLowerCase()) {

            case "priceasc":
                menuItems =
                        menuItemRepository
                                .findByCategoryRestaurantIdAndAvailableTrueOrderByPriceAsc(
                                        restaurantId,
                                        pageable
                                );
                break;

            case "pricedesc":
                menuItems =
                        menuItemRepository
                                .findByCategoryRestaurantIdAndAvailableTrueOrderByPriceDesc(
                                        restaurantId,
                                        pageable
                                );
                break;

            case "name":
                menuItems =
                        menuItemRepository
                                .findByCategoryRestaurantIdAndAvailableTrueOrderByNameAsc(
                                        restaurantId,
                                        pageable
                                );
                break;

            default:
                menuItems =
                        menuItemRepository
                                .findByCategoryRestaurantIdAndAvailableTrue(
                                        restaurantId,
                                        pageable
                                );
                break;
        }

        return menuItems.map(this::mapToResponse);
    }

    private MenuItemResponse mapToResponse(
            MenuItem item) {

        return MenuItemResponse.builder()
                .id(item.getId())
                .name(item.getName())
                .description(item.getDescription())
                .price(item.getPrice())
                .imageUrl(item.getImageUrl())
                .build();
    }

}
