package com.foodflow.controller;

import com.foodflow.dto.response.ApiResponse;
import com.foodflow.dto.response.recommendation.RecommendationResponse;
import com.foodflow.service.RecommendationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/recommendations")
@RequiredArgsConstructor
@Tag(
        name = "AI Recommendation APIs",
        description = "Personalized FoodFlow-AI recommendations"
)
public class RecommendationController {

    private final RecommendationService recommendationService;

    @Operation(
            summary = "Get personalized food recommendations"
    )
    @GetMapping
    public ApiResponse<List<RecommendationResponse>>
    getRecommendations(Authentication authentication) {

        return new ApiResponse<>(
                true,
                "Recommendations fetched successfully",
                recommendationService
                        .getRecommendations(authentication)
        );
    }
}