package com.foodflow.controller;

import com.foodflow.dto.request.order.CheckoutRequest;
import com.foodflow.dto.request.order.UpdateOrderStatusRequest;
import com.foodflow.dto.response.ApiResponse;
import com.foodflow.dto.response.order.OrderResponse;
import com.foodflow.service.FoodOrderService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
@Tag(
        name = "Order APIs",
        description = "Customer and restaurant order management"
)
public class FoodOrderController {

    private final FoodOrderService foodOrderService;

    @Operation(summary = "Checkout cart")
    @PostMapping("/checkout")
    public ApiResponse<OrderResponse> checkout(@RequestBody CheckoutRequest request , Authentication authentication){
        return foodOrderService.checkout(request,authentication);
    }

    @Operation(summary = "Get my orders")
    @GetMapping
    public ApiResponse<List<OrderResponse>> getMyOrders(Authentication authentication){
        return foodOrderService.getMyOrders(authentication);
    }

    @Operation(summary = "Get order by ID")
    @GetMapping("/{orderId}")
    public ApiResponse<OrderResponse> getOrderById(@PathVariable Long orderId,Authentication authentication){
        return foodOrderService.getOrderById(orderId,authentication);
    }


    @GetMapping("/restaurant")
    public ApiResponse<List<OrderResponse>> getRestaurantOrder(Authentication authentication){
        return foodOrderService.getRestaurantOrders(authentication);
    }

    @Operation(summary = "Update order status")
    @PutMapping("/{orderId}/status")
    public ApiResponse<OrderResponse> updateOrderStatus(@PathVariable Long orderId , @RequestBody UpdateOrderStatusRequest request , Authentication authentication){

        return  foodOrderService.updateOrderStatus(orderId,request,authentication);
        
    }

    @Operation(summary = "Cancel order")
    @PutMapping("/{orderId}/cancel")
    public ApiResponse<OrderResponse> cancelOrder(
            @PathVariable Long orderId,
            Authentication authentication) {

        return foodOrderService.cancelOrder(orderId, authentication);
    }



}
