package com.foodflow.dto.response.review;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class ReviewResponse {

    private Long reviewId;

    private String customerName;

    private Integer rating;

    private String comment;

    private LocalDateTime reviewTime;


}
