package com.foodflow.dto.response.order;

import com.foodflow.entity.OrderStatus;
import lombok.Builder;
import lombok.Data;
import org.hibernate.query.Order;

import java.math.BigDecimal;
import java.util.List;

@Data
@Builder
public class OrderResponse {

    private Long orderId;

    private String restaurantName;

    private OrderStatus status;

    private BigDecimal totalAmount;

    private List<OrderItemResponse> items;

}
