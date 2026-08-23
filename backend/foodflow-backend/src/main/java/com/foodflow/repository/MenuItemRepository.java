package com.foodflow.repository;

import com.foodflow.entity.MenuItem;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MenuItemRepository extends JpaRepository<MenuItem,Long> {
    List<MenuItem> findByCategoryId(Long categoryId);

    List<MenuItem> findByCategoryRestaurantIdAndNameContainingIgnoreCaseAndAvailableTrue(Long restaurantId , String keyword);

    Page<MenuItem> findByCategoryRestaurantIdAndAvailableTrue(
            Long restaurantId,
            Pageable pageable
    );

    Page<MenuItem> findByCategoryRestaurantIdAndAvailableTrueOrderByPriceAsc(
            Long restaurantId,
            Pageable pageable
    );

    Page<MenuItem> findByCategoryRestaurantIdAndAvailableTrueOrderByPriceDesc(
            Long restaurantId,
            Pageable pageable
    );

    Page<MenuItem> findByCategoryRestaurantIdAndAvailableTrueOrderByNameAsc(
            Long restaurantId,
            Pageable pageable
    );

    long countByCategoryRestaurantId(Long restaurantId);

    long countByCategoryRestaurantIdAndAvailableTrue(Long restaurantId);

    long countByCategoryRestaurantIdAndAvailableFalse(Long restaurantId);

    List<MenuItem> findByCategoryIdAndAvailableTrue(Long categoryId);
}
