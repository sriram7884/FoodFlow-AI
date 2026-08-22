package com.foodflow.dto.response.report;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class TopSellingItemResponse {

    private String itemName;

    private long totalQuantitySold;

}
