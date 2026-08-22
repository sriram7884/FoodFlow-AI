package com.foodflow.service;

import com.foodflow.dto.response.favorite.FavoriteResponse;
import com.foodflow.entity.Favorite;
import com.foodflow.entity.Restaurant;
import com.foodflow.entity.User;
import com.foodflow.exception.FavoriteAlreadyExistsException;
import com.foodflow.exception.FavoriteNotFoundException;
import com.foodflow.exception.RestaurantNotFoundException;
import com.foodflow.exception.UserNotFoundException;
import com.foodflow.repository.FavoriteRepository;
import com.foodflow.repository.RestaurantRepository;
import com.foodflow.repository.ReviewRepository;
import com.foodflow.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class FavoriteService {

    private final FavoriteRepository favoriteRepository;
    private final UserRepository userRepository;
    private final RestaurantRepository restaurantRepository;
    private final ReviewRepository reviewRepository;

    public FavoriteResponse addFavorite(Long restaurantId , Authentication authentication){

        User customer = userRepository.findByEmail(authentication.getName())
                .orElseThrow(()-> new UserNotFoundException("User not found"));

        Restaurant restaurant = restaurantRepository.findById(restaurantId)
                .orElseThrow(() -> new RestaurantNotFoundException("Restaurant not found"));

        if(favoriteRepository.existsByCustomerAndRestaurant(customer,restaurant)){
            throw new FavoriteAlreadyExistsException("Restaurant is already in favorite");
        }

        Favorite favorite = Favorite.builder()
                .customer(customer)
                .restaurant(restaurant)
                .createdAt(LocalDateTime.now())
                .build();

        favoriteRepository.save(favorite);

        double averageRating = reviewRepository.findByRestaurantOrderByReviewTimeDesc(restaurant)
                .stream()
                .mapToInt(review -> review.getRating())
                .average()
                .orElse(0);

        return FavoriteResponse.builder()
                .restaurantId(restaurant.getId())
                .restaurantName(restaurant.getName())
                .restaurantAddress(restaurant.getAddress())
                .restaurantPhone(restaurant.getPhone())
                .averageRating(Math.round(averageRating * 10.0) / 10.0)
                .build();

    }

    public List<FavoriteResponse> getFavorites(Authentication authentication){

        User customer = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        return favoriteRepository.findByCustomer(customer)
                .stream()
                .map(favorite -> {

                    Restaurant restaurant = favorite.getRestaurant();

                     double averagrRating = reviewRepository.findByRestaurantOrderByReviewTimeDesc(restaurant)
                             .stream()
                             .mapToInt(review -> review.getRating())
                             .average()
                             .orElse(0);

                     return FavoriteResponse.builder()
                             .restaurantId(restaurant.getId())
                             .restaurantName(restaurant.getName())
                             .restaurantAddress(restaurant.getAddress())
                             .restaurantPhone(restaurant.getPhone())
                             .averageRating(Math.round(averagrRating * 10.0) / 10.0)
                             .build();
                })
                .toList();

    }

    public void removeFavorite(Long restaurantId , Authentication authentication){

        User customer = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        Restaurant restaurant = restaurantRepository.findById(restaurantId)
                .orElseThrow(() -> new RestaurantNotFoundException("Restaurant not found"));

        Favorite favorite =  favoriteRepository.findByCustomerAndRestaurant(customer,restaurant)
                .orElseThrow(() -> new FavoriteNotFoundException("Favorite restaurant not found"));

        favoriteRepository.delete(favorite);

    }

}
