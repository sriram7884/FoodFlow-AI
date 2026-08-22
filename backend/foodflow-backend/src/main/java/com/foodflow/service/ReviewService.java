package com.foodflow.service;

import com.foodflow.dto.request.review.CreateReviewRequest;
import com.foodflow.dto.response.review.RestaurantRatingResponse;
import com.foodflow.dto.response.review.ReviewResponse;
import com.foodflow.entity.*;
import com.foodflow.exception.*;
import com.foodflow.repository.FoodOrderRepository;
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
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final FoodOrderRepository foodOrderRepository;
    private final UserRepository userRepository;
    private final RestaurantRepository restaurantRepository;

    public ReviewResponse createReview(CreateReviewRequest request , Authentication authentication){

        User customer = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        FoodOrder order = foodOrderRepository
                .findByIdAndCustomerId(request.getOrderId() , customer.getId())
                .orElseThrow(() -> new OrderNotFoundException("Order not found"));

        if(order.getStatus() != OrderStatus.DELIVERED){
            throw new ReviewNotAllowedException("Review can only be added after the order is delivered");
        }

        reviewRepository.findByFoodOrderId(order.getId())
                .ifPresent(review -> {
                    throw new ReviewAlreadyExistsException("Review already exists for this order");
                });

        Review review = Review.builder()
                .rating(request.getRating())
                .comment(request.getComment())
                .reviewTime(LocalDateTime.now())
                .customer(customer)
                .restaurant(order.getRestaurant())
                .foodOrder(order)
                .build();

        Review savedReview = reviewRepository.save(review);

        return ReviewResponse.builder()
                .reviewId(savedReview.getId())
                .customerName(customer.getName())
                .rating(savedReview.getRating())
                .comment(savedReview.getComment())
                .reviewTime(savedReview.getReviewTime())
                .build();

    }

    public List<ReviewResponse> getRestaurantReviews(Long restaurantId){

        Restaurant restaurant = restaurantRepository.findById(restaurantId)
                .orElseThrow(() -> new RestaurantNotFoundException("Restaurant not found"));

        return reviewRepository.findByRestaurantOrderByReviewTimeDesc(restaurant)
                .stream()
                .map(review -> ReviewResponse.builder()
                        .reviewId(review.getId())
                        .customerName(review.getCustomer().getName())
                        .rating(review.getRating())
                        .comment(review.getComment())
                        .reviewTime(review.getReviewTime())
                        .build())
                .toList();

    }

    public RestaurantRatingResponse getRestaurantRating(Long restaurantId){

        Restaurant restaurant = restaurantRepository.findById(restaurantId)
                .orElseThrow(() -> new RestaurantNotFoundException("Restaurant not found"));

        List<Review> reviews = reviewRepository.findByRestaurantOrderByReviewTimeDesc(restaurant);

        if(reviews.isEmpty()){
            return RestaurantRatingResponse.builder()
                    .averageRating(0.0)
                    .totalReviews(0L)
                    .build();
        }

        double average = reviews.stream()
                .mapToInt(Review::getRating)
                .average()
                .orElse(0);

        return RestaurantRatingResponse.builder()
                .averageRating(Math.round(average * 10.0) / 10.0)
                .totalReviews((long) reviews.size())
                .build();

    }


}
