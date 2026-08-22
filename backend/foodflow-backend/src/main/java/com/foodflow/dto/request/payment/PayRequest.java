package com.foodflow.dto.request.payment;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class PayRequest {

    @NotNull(message = "Order ID is required")
    private Long orderId;

}
