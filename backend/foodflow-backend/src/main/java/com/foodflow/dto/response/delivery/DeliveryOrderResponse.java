package com.foodflow.dto.response.delivery;

import com.foodflow.entity.DeliveryAssignmentStatus;
import com.foodflow.entity.OrderStatus;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@Builder
public class DeliveryOrderResponse {

    private Long orderId;

    private String restaurantName;

    private String restaurantAddress;

    private String deliveryAddress;

    private String customerName;

    private String customerEmail;

    private BigDecimal totalAmount;

    private OrderStatus orderStatus;

    private DeliveryAssignmentStatus deliveryStatus;

    private LocalDateTime orderTime;

    private LocalDateTime assignedAt;

    private LocalDateTime pickedUpAt;

    private LocalDateTime deliveredAt;

}