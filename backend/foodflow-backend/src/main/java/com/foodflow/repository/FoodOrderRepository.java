package com.foodflow.repository;

import com.foodflow.entity.FoodOrder;
import com.foodflow.entity.OrderStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface FoodOrderRepository extends JpaRepository<FoodOrder,Long> {

    List<FoodOrder> findByCustomerId(Long customerId);
    List<FoodOrder> findByCustomerIdOrderByOrderTimeDesc(Long customerId);
    Optional<FoodOrder> findByIdAndCustomerId(Long orderId,Long customerId);
    List<FoodOrder> findByRestaurantOwnerIdOrderByOrderTimeDesc(Long ownerId);
    Optional<FoodOrder> findByIdAndRestaurantOwnerId(Long orderId,Long ownerId);
    long count();
    long countByStatus(OrderStatus status);
    List<FoodOrder> findByRestaurantId(Long restaurantId);

    long countByRestaurantId(Long restaurantId);

    long countByRestaurantIdAndStatus(
            Long restaurantId,
            OrderStatus status
    );
    List<FoodOrder> findByRestaurantIdAndStatus(
            Long restaurantId,
            OrderStatus status
    );
    List<FoodOrder> findByStatus(OrderStatus status);

}
