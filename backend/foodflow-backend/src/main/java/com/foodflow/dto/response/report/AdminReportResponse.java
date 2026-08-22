package com.foodflow.dto.response.report;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;

@Data
@Builder
public class AdminReportResponse {

    private long totalUsers;

    private long totalRestaurants;

    private long totalOrders;

    private BigDecimal totalRevenue;

}
