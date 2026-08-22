package com.foodflow.controller;

import com.foodflow.dto.request.review.CreateReviewRequest;
import com.foodflow.dto.response.ApiResponse;
import com.foodflow.dto.response.review.RestaurantRatingResponse;
import com.foodflow.dto.response.review.ReviewResponse;
import com.foodflow.service.ReviewService;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reviews")
@RequiredArgsConstructor
@Tag(
        name = "Review APIs",
        description = "Restaurant reviews"
)
public class ReviewController {

    private final ReviewService reviewService;

    @PostMapping
    public ResponseEntity<ApiResponse<ReviewResponse>> createReview(@Valid @RequestBody CreateReviewRequest request , Authentication authentication){

        ReviewResponse response = reviewService.createReview(request,authentication);

        return ResponseEntity.ok( new ApiResponse<>(true,"Review submitted successfully",response));

    }

    @GetMapping("/restaurant/{restaurantId}")
    public ResponseEntity<ApiResponse<List<ReviewResponse>>> getRestaurantReviews(@PathVariable Long restaurantId){

        List<ReviewResponse> reviews = reviewService.getRestaurantReviews(restaurantId);

        return ResponseEntity.ok(new ApiResponse<>(true,"Reviews fetched successfully",reviews));

    }

    @GetMapping("/restaurant/{restaurantId}/rating")
    public ResponseEntity<ApiResponse<RestaurantRatingResponse>> getRestaurantRating(@PathVariable Long restaurantId){

        RestaurantRatingResponse response = reviewService.getRestaurantRating(restaurantId);

        return ResponseEntity.ok(new ApiResponse<>(true,"Restaurant rating fetched successfully",response));

    }

}
