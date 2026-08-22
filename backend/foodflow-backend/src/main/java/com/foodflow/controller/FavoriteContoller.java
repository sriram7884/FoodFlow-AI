package com.foodflow.controller;

import com.foodflow.dto.response.ApiResponse;
import com.foodflow.dto.response.favorite.FavoriteResponse;
import com.foodflow.service.FavoriteService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/favorites")
@RequiredArgsConstructor
@Tag(
        name = "Favorite APIs",
        description = "Favorite restaurants"
)
public class FavoriteContoller {

    private final FavoriteService favoriteService;

    @PostMapping("/{restaurantId}")
    public ResponseEntity<ApiResponse<FavoriteResponse>> addFavorite(@PathVariable Long restaurantId , Authentication authentication){

        FavoriteResponse response = favoriteService.addFavorite(restaurantId,authentication);

        return ResponseEntity.ok(new ApiResponse<>(true,"Restaurant added to favorites successfully",response));

    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<FavoriteResponse>>> getFavorites(Authentication authentication){

        List<FavoriteResponse> response = favoriteService.getFavorites(authentication);

        return ResponseEntity.ok(new ApiResponse<>(true,"Favorite fetched successfully",response));
    }

    @DeleteMapping("/{restaurantId}")
    public ResponseEntity<ApiResponse<Object>> removeFavorite(@PathVariable Long restaurantId , Authentication authentication){

        favoriteService.removeFavorite(restaurantId,authentication);

        return ResponseEntity.ok(
                new ApiResponse<>(true,"Restaurant removed from favorites successfully",null)
        );

    }

}
