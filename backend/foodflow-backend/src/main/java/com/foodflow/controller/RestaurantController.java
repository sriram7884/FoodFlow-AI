package com.foodflow.controller;

import com.foodflow.dto.request.restaurant.CreateRestaurantRequest;
import com.foodflow.dto.response.ApiResponse;
import com.foodflow.dto.response.restaurant.RestaurantDashboardResponse;
import com.foodflow.dto.response.restaurant.RestaurantResponse;
import com.foodflow.service.RestaurantService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("api/restaurants")
@RequiredArgsConstructor
@Tag(
        name = "Restaurant APIs",
        description = "Restaurant registration and dashboard"
)
public class RestaurantController {

    private final RestaurantService restaurantService;

    @Operation(summary = "Create restaurant")
    @PostMapping
    public String createRestaurant(
            @RequestBody CreateRestaurantRequest request,
            Authentication authentication) {

        return restaurantService.createRestaurant(
                request,
                authentication
        );
    }

    @Operation(summary = "Get approved restaurants")
    @GetMapping
    public List<RestaurantResponse> getAllRestaurants() {

        return restaurantService.getAllApprovedRestaurants();

    }

    @GetMapping("/{id}")
    public RestaurantResponse getRestaurantById(
            @PathVariable Long id) {

        return restaurantService.getApprovedRestaurantById(id);

    }

    @Operation(summary = "Get restaurant dashboard")
    @GetMapping("/dashboard")
    public ApiResponse<RestaurantDashboardResponse> getDashboard(
            Authentication authentication) {

        return new ApiResponse<>(
                true,
                "Restaurant dashboard fetched successfully",
                restaurantService.getDashboard(authentication)
        );

    }

    @Operation(summary = "Get my restaurant")
    @GetMapping("/me")
    public RestaurantResponse getMyRestaurant(
            Authentication authentication) {

        return restaurantService.getMyRestaurant(authentication);

    }

    @Operation(summary = "Update my restaurant")
    @PutMapping("/me")
    public RestaurantResponse updateRestaurant(
            @RequestBody CreateRestaurantRequest request,
            Authentication authentication) {

        return restaurantService.updateRestaurant(
                request,
                authentication
        );

    }

}
