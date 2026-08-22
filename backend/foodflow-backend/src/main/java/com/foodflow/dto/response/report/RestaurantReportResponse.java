package com.foodflow.dto.response.report;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;

@Data
@Builder
public class RestaurantReportResponse {

    private long totalOrders;

    private long completedOrders;

    private long cancelledOrders;

    private BigDecimal totalRevenue;

    private BigDecimal averageOrderValue;

}
