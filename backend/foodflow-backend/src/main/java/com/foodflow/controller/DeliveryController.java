package com.foodflow.controller;

import com.foodflow.dto.response.ApiResponse;
import com.foodflow.dto.response.delivery.DeliveryOrderResponse;
import com.foodflow.service.DeliveryService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/delivery")
@RequiredArgsConstructor
@Tag(
        name = "Delivery APIs",
        description = "Delivery boy order management APIs"
)
public class DeliveryController {

    private final DeliveryService deliveryService;

    @Operation(summary = "Get available delivery orders")
    @GetMapping("/orders/available")
    public ApiResponse<List<DeliveryOrderResponse>> getAvailableOrders() {

        return new ApiResponse<>(
                true,
                "Available delivery orders fetched successfully",
                deliveryService.getAvailableOrders()
        );

    }

    @Operation(summary = "Get my deliveries")
    @GetMapping("/orders/my")
    public ApiResponse<List<DeliveryOrderResponse>> getMyDeliveries(
            Authentication authentication) {

        return new ApiResponse<>(
                true,
                "My deliveries fetched successfully",
                deliveryService.getMyDeliveries(authentication)
        );

    }

    @Operation(summary = "Accept delivery order")
    @PutMapping("/orders/{orderId}/accept")
    public ApiResponse<DeliveryOrderResponse> acceptOrder(
            @PathVariable Long orderId,
            Authentication authentication) {

        return new ApiResponse<>(
                true,
                "Delivery accepted successfully",
                deliveryService.acceptOrder(
                        orderId,
                        authentication
                )
        );

    }

    @Operation(summary = "Pick up order")
    @PutMapping("/orders/{orderId}/pickup")
    public ApiResponse<DeliveryOrderResponse> pickupOrder(
            @PathVariable Long orderId,
            Authentication authentication) {

        return new ApiResponse<>(
                true,
                "Order picked up successfully",
                deliveryService.pickupOrder(
                        orderId,
                        authentication
                )
        );

    }

    @Operation(summary = "Mark order as delivered")
    @PutMapping("/orders/{orderId}/deliver")
    public ApiResponse<DeliveryOrderResponse> deliverOrder(
            @PathVariable Long orderId,
            Authentication authentication) {

        return new ApiResponse<>(
                true,
                "Order delivered successfully",
                deliveryService.deliverOrder(
                        orderId,
                        authentication
                )
        );

    }

}