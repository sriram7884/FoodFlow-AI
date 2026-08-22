package com.foodflow.service;

import com.foodflow.dto.response.AdminDashboardResponse;
import com.foodflow.dto.response.admin.AdminOrderResponse;
import com.foodflow.dto.response.order.OrderItemResponse;
import com.foodflow.entity.FoodOrder;
import com.foodflow.entity.OrderStatus;
import com.foodflow.entity.Restaurant;
import com.foodflow.entity.RestaurantStatus;
import com.foodflow.entity.User;
import com.foodflow.exception.RestaurantNotFoundException;
import com.foodflow.repository.FoodOrderRepository;
import com.foodflow.repository.RestaurantRepository;
import com.foodflow.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AdminService {

    private final UserRepository userRepository;
    private final RestaurantRepository restaurantRepository;
    private final FoodOrderRepository foodOrderRepository;
    private final NotificationService notificationService;

    public List<Restaurant> getPendingRestaurants() {

        return restaurantRepository.findByStatus(
                RestaurantStatus.PENDING
        );

    }

    public String approveRestaurant(Long id) {

        Restaurant restaurant =
                restaurantRepository.findById(id)
                        .orElseThrow(() ->
                                new RestaurantNotFoundException(
                                        "Restaurant not found"
                                ));

        restaurant.setStatus(
                RestaurantStatus.APPROVED
        );

        notificationService.createNotification(
                restaurant.getOwner(),
                "Restaurant Approved",
                "Congratulations! Your restaurant has been approved."
        );

        restaurantRepository.save(restaurant);

        return "Restaurant Approved Successfully";
    }

    public String rejectRestaurant(Long id) {

        Restaurant restaurant =
                restaurantRepository.findById(id)
                        .orElseThrow(() ->
                                new RestaurantNotFoundException(
                                        "Restaurant not found"
                                ));

        restaurant.setStatus(
                RestaurantStatus.REJECTED
        );

        notificationService.createNotification(
                restaurant.getOwner(),
                "Restaurant Rejected",
                "Your restaurant registration has been rejected."
        );

        restaurantRepository.save(restaurant);

        return "Restaurant Rejected successfully";
    }

    public String blockRestaurant(Long id) {

        Restaurant restaurant =
                restaurantRepository.findById(id)
                        .orElseThrow(() ->
                                new RestaurantNotFoundException(
                                        "Restaurant not found"
                                ));

        restaurant.setStatus(
                RestaurantStatus.BLOCKED
        );

        restaurantRepository.save(restaurant);

        return "Restaurant Blocked successfully";
    }

    public String unblockRestaurant(Long id) {

        Restaurant restaurant =
                restaurantRepository.findById(id)
                        .orElseThrow(() ->
                                new RestaurantNotFoundException(
                                        "Restaurant not found"
                                ));

        restaurant.setStatus(
                RestaurantStatus.APPROVED
        );

        restaurantRepository.save(restaurant);

        return "Restaurant Unblocked successfully";
    }

    public AdminDashboardResponse getDashboard() {

        return AdminDashboardResponse.builder()

                .totalUsers(
                        userRepository.count()
                )

                .totalRestaurants(
                        restaurantRepository.count()
                )

                .pendingRestaurants(
                        restaurantRepository.countByStatus(
                                RestaurantStatus.PENDING
                        )
                )

                .approvedRestaurants(
                        restaurantRepository.countByStatus(
                                RestaurantStatus.APPROVED
                        )
                )

                .rejectedRestaurants(
                        restaurantRepository.countByStatus(
                                RestaurantStatus.REJECTED
                        )
                )

                .blockedRestaurants(
                        restaurantRepository.countByStatus(
                                RestaurantStatus.BLOCKED
                        )
                )

                .totalOrders(
                        foodOrderRepository.count()
                )

                .pendingOrders(
                        foodOrderRepository.countByStatus(
                                OrderStatus.PENDING
                        )
                )

                .completedOrders(
                        foodOrderRepository.countByStatus(
                                OrderStatus.DELIVERED
                        )
                )

                .cancelledOrders(
                        foodOrderRepository.countByStatus(
                                OrderStatus.CANCELLED
                        )
                )

                .build();
    }

    public List<Restaurant> getAllRestaurants() {

        return restaurantRepository.findAll();

    }

    public List<User> getAllUsers() {

        return userRepository.findAll();

    }

    public List<AdminOrderResponse> getAllOrders() {

        return foodOrderRepository.findAll()
                .stream()
                .map(this::mapToAdminOrderResponse)
                .toList();

    }

    private AdminOrderResponse mapToAdminOrderResponse(
            FoodOrder order) {

        List<OrderItemResponse> items =
                order.getOrderItems()
                        .stream()
                        .map(item ->
                                OrderItemResponse.builder()
                                        .itemName(
                                                item.getMenuItem()
                                                        .getName()
                                        )
                                        .quantity(
                                                item.getQuantity()
                                        )
                                        .price(
                                                item.getPrice()
                                        )
                                        .subtotal(
                                                item.getPrice()
                                                        .multiply(
                                                                BigDecimal.valueOf(
                                                                        item.getQuantity()
                                                                )
                                                        )
                                        )
                                        .build()
                        )
                        .toList();

        return AdminOrderResponse.builder()

                .orderId(
                        order.getId()
                )

                .orderTime(
                        order.getOrderTime()
                )

                .status(
                        order.getStatus()
                )

                .totalAmount(
                        order.getTotalAmount()
                )

                .customerName(
                        order.getCustomer() != null
                                ? order.getCustomer().getName()
                                : null
                )

                .customerEmail(
                        order.getCustomer() != null
                                ? order.getCustomer().getEmail()
                                : null
                )

                .restaurantName(
                        order.getRestaurant() != null
                                ? order.getRestaurant().getName()
                                : null
                )

                .items(items)

                .build();
    }

}
