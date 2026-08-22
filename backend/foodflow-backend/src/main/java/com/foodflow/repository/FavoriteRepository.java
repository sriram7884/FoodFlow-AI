package com.foodflow.repository;

import com.foodflow.entity.Favorite;
import com.foodflow.entity.Restaurant;
import com.foodflow.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface FavoriteRepository extends JpaRepository<Favorite,Long> {

    List<Favorite> findByCustomer(User customer);

    Optional<Favorite> findByCustomerAndRestaurant(User customer , Restaurant restaurant);

    boolean existsByCustomerAndRestaurant(User customer , Restaurant restaurant);

    void deleteByCustomerAndRestaurant(User customer , Restaurant restaurant);

}
