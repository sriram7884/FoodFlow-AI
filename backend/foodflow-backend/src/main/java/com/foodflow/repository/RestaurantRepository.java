package com.foodflow.repository;

import com.foodflow.entity.Restaurant;
import com.foodflow.entity.RestaurantStatus;
import com.foodflow.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface RestaurantRepository extends JpaRepository<Restaurant,Long> {

    List<Restaurant> findByOwner(User owner);

    List<Restaurant> findByStatus(RestaurantStatus status);

    Optional<Restaurant> findByIdAndStatus(Long id , RestaurantStatus status);

    long countByStatus(RestaurantStatus status);

    long count();



}
