package com.foodflow.dto.response;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class AdminDashboardResponse {

    private long totalUsers;

    private long totalRestaurants;

    private long pendingRestaurants;

    private long approvedRestaurants;

    private long rejectedRestaurants;

    private long blockedRestaurants;

    private long totalOrders;

    private long pendingOrders;

    private long completedOrders;

    private long cancelledOrders;

}
