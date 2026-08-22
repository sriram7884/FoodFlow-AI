package com.foodflow.dto.response.restaurant;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;

@Data
@Builder
public class RestaurantDashboardResponse {

    private String restaurantName;

    private long totalOrders;

    private long pendingOrders;

    private long acceptedOrders;

    private long preparingOrders;

    private long readyOrders;

    private long outForDeliveryOrders;

    private long deliveredOrders;

    private long cancelledOrders;

    private BigDecimal totalRevenue;

    private BigDecimal todayRevenue;

    private long totalCategories;

    private long totalMenuItems;

    private long availableMenuItems;

    private long unavailableMenuItems;

}
