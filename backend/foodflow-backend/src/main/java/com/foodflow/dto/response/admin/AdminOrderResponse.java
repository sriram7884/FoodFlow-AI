package com.foodflow.dto.response.admin;

import com.foodflow.dto.response.order.OrderItemResponse;
import com.foodflow.entity.OrderStatus;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
public class AdminOrderResponse {

    private Long orderId;

    private LocalDateTime orderTime;

    private OrderStatus status;

    private BigDecimal totalAmount;

    private String customerName;

    private String customerEmail;

    private String restaurantName;

    private List<OrderItemResponse> items;

}
