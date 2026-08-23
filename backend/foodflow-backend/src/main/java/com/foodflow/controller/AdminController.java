package com.foodflow.controller;

import com.foodflow.dto.response.AdminDashboardResponse;
import com.foodflow.dto.response.ApiResponse;
import com.foodflow.dto.response.admin.AdminOrderResponse;
import com.foodflow.dto.response.admin.AdminRestaurantResponse;
import com.foodflow.dto.response.admin.AdminUserResponse;
import com.foodflow.service.AdminService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@Tag(
        name = "Admin APIs",
        description = "Administrator management APIs"
)
public class AdminController {

    private final AdminService adminService;

    @GetMapping("/restaurants/pending")
    public List<AdminRestaurantResponse> getPendingRestaurants() {

        return adminService.getPendingRestaurants();

    }

    @PutMapping("/restaurants/{id}/approve")
    public String approveRestaurant(
            @PathVariable Long id) {

        return adminService.approveRestaurant(id);

    }

    @PutMapping("/restaurants/{id}/reject")
    public String rejectRestaurant(
            @PathVariable Long id) {

        return adminService.rejectRestaurant(id);

    }

    @PutMapping("/restaurants/{id}/block")
    public String blockRestaurant(
            @PathVariable Long id) {

        return adminService.blockRestaurant(id);

    }

    @PutMapping("/restaurants/{id}/unblock")
    public String unblockRestaurant(
            @PathVariable Long id) {

        return adminService.unblockRestaurant(id);

    }

    @GetMapping("/dashboard")
    public ApiResponse<AdminDashboardResponse> getDashboard() {

        return new ApiResponse<>(
                true,
                "Dashboard fetched successfully",
                adminService.getDashboard()
        );

    }

    @GetMapping("/restaurants")
    public List<AdminRestaurantResponse> getAllRestaurants() {

        return adminService.getAllRestaurants();

    }

    @GetMapping("/users")
    public List<AdminUserResponse> getAllUsers() {

        return adminService.getAllUsers();

    }

    @GetMapping("/orders")
    public List<AdminOrderResponse> getAllOrders() {

        return adminService.getAllOrders();

    }

}