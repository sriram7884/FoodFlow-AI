package com.foodflow.service;

import com.foodflow.dto.request.order.CheckoutRequest;
import com.foodflow.dto.request.order.UpdateOrderStatusRequest;
import com.foodflow.dto.response.ApiResponse;
import com.foodflow.dto.response.order.OrderItemResponse;
import com.foodflow.dto.response.order.OrderResponse;
import com.foodflow.entity.*;
import com.foodflow.exception.CartNotFoundException;
import com.foodflow.exception.UserNotFoundException;
import com.foodflow.repository.CartRepository;
import com.foodflow.repository.FoodOrderRepository;
import com.foodflow.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class FoodOrderService {

    private final UserRepository userRepository;
    private final CartRepository cartRepository;
    private final FoodOrderRepository foodOrderRepository;
    private final NotificationService notificationService;

    @Transactional
    public ApiResponse<OrderResponse> checkout(CheckoutRequest request , Authentication authentication){

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        Cart cart = cartRepository.findByUserId(user.getId())
                .orElseThrow(() -> new CartNotFoundException("Cart not found"));

        if(cart.getCartItems().isEmpty()){
            throw new CartNotFoundException("Your Cart is Empty");
        }

        FoodOrder foodOrder = FoodOrder.builder()
                .customer(user)
                .restaurant(cart.getRestaurant())
                .orderTime(LocalDateTime.now())
                .status(OrderStatus.PENDING)
                .totalAmount(BigDecimal.ZERO)
                .deliveryAddress(request.getDeliveryAddress())
                .build();

        BigDecimal totalAmount = BigDecimal.ZERO;

        List<OrderItem> orderItems = new ArrayList<>();

        for (CartItem cartItem : cart.getCartItems()) {

            MenuItem menuItem = cartItem.getMenuItem();

            if (!menuItem.isAvailable()) {
                throw new IllegalStateException(
                        "Menu item '" + menuItem.getName()
                                + "' is currently unavailable"
                );
            }

            if (cartItem.getQuantity() <= 0) {
                throw new IllegalStateException(
                        "Invalid quantity for menu item '"
                                + menuItem.getName() + "'"
                );
            }

            BigDecimal subtotal = menuItem.getPrice()
                    .multiply(
                            BigDecimal.valueOf(
                                    cartItem.getQuantity()
                            )
                    );

            totalAmount = totalAmount.add(subtotal);

            OrderItem orderItem = OrderItem.builder()
                    .foodOrder(foodOrder)
                    .menuItem(menuItem)
                    .quantity(cartItem.getQuantity())
                    .price(menuItem.getPrice())
                    .build();

            orderItems.add(orderItem);
        }

        foodOrder.setTotalAmount(totalAmount);
        foodOrder.setOrderItems(orderItems);
        orderItems.forEach(item -> item.setFoodOrder(foodOrder));

        FoodOrder savedOrder = foodOrderRepository.save(foodOrder);

        notificationService.createNotification(
                user,
                "Order Placed",
                "Your order #" + savedOrder.getId() + " has been placed successfully."
        );

        cart.getCartItems().clear();
        cartRepository.save(cart);

        List<OrderItemResponse> itemResponses = savedOrder.getOrderItems()
                .stream()
                .map(item -> OrderItemResponse.builder()
                        .itemName(item.getMenuItem().getName())
                        .quantity(item.getQuantity())
                        .price(item.getPrice())
                        .subtotal(
                                item.getPrice().multiply(BigDecimal.valueOf(item.getQuantity())
                                )
                        )
                        .build())
                .toList();

        OrderResponse orderResponse = OrderResponse.builder()
                .orderId(savedOrder.getId())
                .restaurantName(savedOrder.getRestaurant().getName())
                .status(savedOrder.getStatus())
                .totalAmount(savedOrder.getTotalAmount())
                .deliveryAddress(savedOrder.getDeliveryAddress())
                .items(itemResponses)
                .build();

        return ApiResponse.<OrderResponse>builder()
                .success(true)
                .message("Order placed Succesfully")
                .data(orderResponse)
                .build();

    }

    public ApiResponse<List<OrderResponse>> getMyOrders(Authentication authentication){
        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UserNotFoundException("User not Found"));

        List<FoodOrder> orders = foodOrderRepository.findByCustomerIdOrderByOrderTimeDesc(user.getId());

        List<OrderResponse> responses = orders.stream()
                .map(order -> {
                    List<OrderItemResponse> items = order.getOrderItems()
                            .stream()
                            .map(item -> OrderItemResponse.builder()
                                    .itemName(item.getMenuItem().getName())
                                    .quantity(item.getQuantity())
                                    .price(item.getPrice())
                                    .subtotal(
                                            item.getPrice().multiply(
                                                    BigDecimal.valueOf(item.getQuantity())
                                            )
                                    )
                                    .build()
                            )
                            .toList();

                    return  OrderResponse.builder()
                            .orderId(order.getId())
                            .restaurantName(order.getRestaurant().getName())
                            .status(order.getStatus())
                            .totalAmount(order.getTotalAmount())
                            .deliveryAddress(order.getDeliveryAddress())
                            .items(items)
                            .build();
                })
                .toList();

        return ApiResponse.<List<OrderResponse>>builder()
                .success(true)
                .message("Orders fetched successfully")
                .data(responses)
                .build();
    }

    public ApiResponse<OrderResponse> getOrderById(Long orderId,Authentication authentication){
        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        FoodOrder order = foodOrderRepository.findByIdAndCustomerId(orderId, user.getId())
                .orElseThrow(() -> new RuntimeException("Order not found"));

        List<OrderItemResponse> items = order.getOrderItems()
                .stream()
                .map( item -> OrderItemResponse.builder()
                        .itemName(item.getMenuItem().getName())
                        .quantity(item.getQuantity())
                        .price(item.getPrice())
                        .subtotal(
                                item.getPrice().multiply(
                                        BigDecimal.valueOf(item.getQuantity())
                                )
                        )
                        .build()
                )
                .toList();

        OrderResponse response = OrderResponse.builder()
                .orderId(order.getId())
                .restaurantName(order.getRestaurant().getName())
                .status(order.getStatus())
                .totalAmount(order.getTotalAmount())
                .deliveryAddress(order.getDeliveryAddress())
                .items(items)
                .build();

        return ApiResponse.<OrderResponse>builder()
                .success(true)
                .message("Orderfetched successfully")
                .data(response)
                .build();
    }

    public ApiResponse<List<OrderResponse>> getRestaurantOrders(Authentication authentication){

        String email = authentication.getName();

        User owner = userRepository.findByEmail(email)
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        List<FoodOrder> orders = foodOrderRepository
                .findByRestaurantOwnerIdOrderByOrderTimeDesc(owner.getId());

        List<OrderResponse> responses = orders.stream()
                .map( order -> {
                    List<OrderItemResponse> items = order.getOrderItems()
                            .stream()
                            .map(item -> OrderItemResponse.builder()
                                    .itemName(item.getMenuItem().getName())
                                    .quantity(item.getQuantity())
                                    .price(item.getPrice())
                                    .subtotal(
                                            item.getPrice().multiply(
                                                    BigDecimal.valueOf(item.getQuantity())
                                            )
                                    )
                                    .build())
                            .toList();
                    return OrderResponse.builder()
                            .orderId(order.getId())
                            .restaurantName(order.getRestaurant().getName())
                            .status(order.getStatus())
                            .totalAmount(order.getTotalAmount())
                            .deliveryAddress(order.getDeliveryAddress())
                            .items(items)
                            .build();
                        }
                )
                .toList();
        return ApiResponse.<List<OrderResponse>>builder()
                .success(true)
                .message("Restaurant orders fetched succesfully")
                .data(responses)
                .build();
    }

    public ApiResponse<OrderResponse> updateOrderStatus(Long orderId , UpdateOrderStatusRequest request , Authentication authentication){



        String email = authentication.getName();

        User owner = userRepository.findByEmail(email)
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        FoodOrder order = foodOrderRepository
                .findByIdAndRestaurantOwnerId(orderId,owner.getId())
                .orElseThrow(() -> new RuntimeException("Order not found"));

        if (order.getStatus() == OrderStatus.DELIVERED ||
                order.getStatus() == OrderStatus.CANCELLED) {

            throw new RuntimeException("Order is already completed");
        }

        if (!isValidTransition(order.getStatus(), request.getStatus())) {
            throw new RuntimeException("Invalid order status transition");
        }

        order.setStatus(request.getStatus());

        FoodOrder updateOrder = foodOrderRepository.save(order);

        notificationService.createNotification(
                order.getCustomer(),
                "Order Status Updated",
                "Your order #" + order.getId()
                        + " is now "
                        + order.getStatus().name().replace("_", " ")
        );

        List<OrderItemResponse> items = updateOrder.getOrderItems()
                .stream()
                .map( item -> OrderItemResponse.builder()
                        .itemName(item.getMenuItem().getName())
                        .quantity(item.getQuantity())
                        .price(item.getPrice())
                        .subtotal(
                                item.getPrice().multiply(
                                        BigDecimal.valueOf(item.getQuantity())
                                )
                        )
                        .build())
                .toList();

        OrderResponse response = OrderResponse.builder()
                .orderId(updateOrder.getId())
                .restaurantName(updateOrder.getRestaurant().getName())
                .status(updateOrder.getStatus())
                .totalAmount(updateOrder.getTotalAmount())
                .deliveryAddress(updateOrder.getDeliveryAddress())
                .items(items)
                .build();

        return ApiResponse.<OrderResponse>builder()
                .success(true)
                .message("Order status updated successfully")
                .data(response)
                .build();
    }

    private boolean isValidTransition(OrderStatus current,
                                      OrderStatus next) {

        return switch (current) {

            case PENDING ->
                    next == OrderStatus.ACCEPTED ||
                            next == OrderStatus.CANCELLED;

            case ACCEPTED ->
                    next == OrderStatus.PREPARING ||
                            next == OrderStatus.CANCELLED;

            case PREPARING ->
                    next == OrderStatus.READY;

            case READY ->
                    next == OrderStatus.OUT_FOR_DELIVERY;

            case OUT_FOR_DELIVERY ->
                    next == OrderStatus.DELIVERED;

            default -> false;
        };
    }

    public ApiResponse<OrderResponse> cancelOrder(
            Long orderId,
            Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        FoodOrder order = foodOrderRepository
                .findByIdAndCustomerId(orderId, user.getId())
                .orElseThrow(() -> new RuntimeException("Order not found"));

        if (order.getStatus() != OrderStatus.PENDING) {
            throw new RuntimeException(
                    "Only pending orders can be cancelled"
            );
        }

        order.setStatus(OrderStatus.CANCELLED);

        FoodOrder updatedOrder = foodOrderRepository.save(order);

        notificationService.createNotification(
                order.getCustomer(),
                "Order Cancelled",
                "Your order #" + order.getId() + " has been cancelled."
        );

        List<OrderItemResponse> items = updatedOrder.getOrderItems()
                .stream()
                .map(item -> OrderItemResponse.builder()
                        .itemName(item.getMenuItem().getName())
                        .quantity(item.getQuantity())
                        .price(item.getPrice())
                        .subtotal(
                                item.getPrice().multiply(
                                        BigDecimal.valueOf(item.getQuantity())
                                )
                        )
                        .build())
                .toList();

        OrderResponse response = OrderResponse.builder()
                .orderId(updatedOrder.getId())
                .restaurantName(updatedOrder.getRestaurant().getName())
                .status(updatedOrder.getStatus())
                .totalAmount(updatedOrder.getTotalAmount())
                .deliveryAddress(updatedOrder.getDeliveryAddress())
                .items(items)
                .build();

        return ApiResponse.<OrderResponse>builder()
                .success(true)
                .message("Order cancelled successfully")
                .data(response)
                .build();
    }

}
