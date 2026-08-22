package com.foodflow.repository;

import com.foodflow.entity.Restaurant;
import com.foodflow.entity.Review;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ReviewRepository extends JpaRepository<Review , Long> {

    List<Review> findByRestaurantOrderByReviewTimeDesc(Restaurant restaurant);

    Optional<Review> findByFoodOrderId(Long orderId);

}
