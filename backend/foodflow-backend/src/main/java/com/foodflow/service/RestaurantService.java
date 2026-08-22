package com.foodflow.service;

import com.foodflow.dto.request.restaurant.CreateRestaurantRequest;
import com.foodflow.dto.response.restaurant.RestaurantDashboardResponse;
import com.foodflow.dto.response.restaurant.RestaurantResponse;
import com.foodflow.entity.*;
import com.foodflow.exception.RestaurantNotFoundException;
import com.foodflow.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class RestaurantService {

    private final FoodOrderRepository foodOrderRepository;
    private final MenuCategoryRepository menuCategoryRepository;
    private final MenuItemRepository menuItemRepository;

    private final RestaurantRepository restaurantRepository;
    private final UserRepository userRepository;

    public String createRestaurant(CreateRestaurantRequest request, Authentication authentication){

        String email = authentication.getName();

        User owner = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Restaurant restaurant = Restaurant.builder()
                .name(request.getName())
                .description(request.getDescription())
                .address(request.getAddress())
                .phone(request.getPhone())
                .imageUrl(request.getImageUrl())
                .active(true)
                .owner(owner)
                .status(RestaurantStatus.PENDING)
                .build();

        restaurantRepository.save(restaurant);

        return "Restaurent Created Successfully";
    }

    public List<RestaurantResponse> getAllApprovedRestaurants(){
        return restaurantRepository.findByStatus(RestaurantStatus.APPROVED)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    private RestaurantResponse mapToResponse(Restaurant restaurant) {
        return RestaurantResponse.builder()
                .id(restaurant.getId())
                .name(restaurant.getName())
                .description(restaurant.getDescription())
                .address(restaurant.getAddress())
                .phone(restaurant.getPhone())
                .imageUrl(restaurant.getImageUrl())
                .active(restaurant.isActive())
                .build();
    }

    public RestaurantResponse getApprovedRestaurantById(Long id){
        Restaurant restaurant =  restaurantRepository.findByIdAndStatus(id,RestaurantStatus.APPROVED)
                .orElseThrow(() -> new RestaurantNotFoundException("Restaurant Not found"));

        return mapToResponse(restaurant);
    }

    public RestaurantDashboardResponse getDashboard(Authentication authentication) {

        String email = authentication.getName();

        User owner = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Restaurant restaurant = restaurantRepository.findByOwner(owner)
                .stream()
                .findFirst()
                .orElseThrow(() -> new RestaurantNotFoundException("Restaurant not found"));

        Long restaurantId = restaurant.getId();

        long totalOrders = foodOrderRepository.countByRestaurantId(restaurantId);

        long pendingOrders = foodOrderRepository.countByRestaurantIdAndStatus(
                restaurantId,
                OrderStatus.PENDING
        );

        long acceptedOrders = foodOrderRepository.countByRestaurantIdAndStatus(
                restaurantId,
                OrderStatus.ACCEPTED
        );

        long preparingOrders = foodOrderRepository.countByRestaurantIdAndStatus(
                restaurantId,
                OrderStatus.PREPARING
        );

        long readyOrders = foodOrderRepository.countByRestaurantIdAndStatus(
                restaurantId,
                OrderStatus.READY
        );

        long outForDeliveryOrders = foodOrderRepository.countByRestaurantIdAndStatus(
                restaurantId,
                OrderStatus.OUT_FOR_DELIVERY
        );

        long deliveredOrders = foodOrderRepository.countByRestaurantIdAndStatus(
                restaurantId,
                OrderStatus.DELIVERED
        );

        long cancelledOrders = foodOrderRepository.countByRestaurantIdAndStatus(
                restaurantId,
                OrderStatus.CANCELLED
        );

        List<FoodOrder> deliveredOrdersList =
                foodOrderRepository.findByRestaurantIdAndStatus(
                        restaurantId,
                        OrderStatus.DELIVERED
                );

        BigDecimal totalRevenue = deliveredOrdersList.stream()
                .map(FoodOrder::getTotalAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal todayRevenue = deliveredOrdersList.stream()
                .filter(order ->
                        order.getOrderTime()
                                .toLocalDate()
                                .equals(LocalDate.now()))
                .map(FoodOrder::getTotalAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        long totalCategories =
                menuCategoryRepository.countByRestaurantId(restaurantId);

        long totalMenuItems =
                menuItemRepository.countByCategoryRestaurantId(restaurantId);

        long availableMenuItems =
                menuItemRepository.countByCategoryRestaurantIdAndAvailableTrue(
                        restaurantId
                );

        long unavailableMenuItems =
                menuItemRepository.countByCategoryRestaurantIdAndAvailableFalse(
                        restaurantId
                );

        return RestaurantDashboardResponse.builder()
                .restaurantName(restaurant.getName())

                .totalOrders(totalOrders)

                .pendingOrders(pendingOrders)

                .acceptedOrders(acceptedOrders)

                .preparingOrders(preparingOrders)

                .readyOrders(readyOrders)

                .outForDeliveryOrders(outForDeliveryOrders)

                .deliveredOrders(deliveredOrders)

                .cancelledOrders(cancelledOrders)

                .totalRevenue(totalRevenue)

                .todayRevenue(todayRevenue)

                .totalCategories(totalCategories)

                .totalMenuItems(totalMenuItems)

                .availableMenuItems(availableMenuItems)

                .unavailableMenuItems(unavailableMenuItems)

                .build();
    }

    public RestaurantResponse getMyRestaurant(Authentication authentication) {

        String email = authentication.getName();

        User owner = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Restaurant restaurant = restaurantRepository.findByOwner(owner)
                .stream()
                .findFirst()
                .orElseThrow(() ->
                        new RestaurantNotFoundException("Restaurant not found"));

        return mapToResponse(restaurant);

    }

    public RestaurantResponse updateRestaurant(
            CreateRestaurantRequest request,
            Authentication authentication) {

        String email = authentication.getName();

        User owner = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Restaurant restaurant = restaurantRepository.findByOwner(owner)
                .stream()
                .findFirst()
                .orElseThrow(() ->
                        new RestaurantNotFoundException("Restaurant not found"));

        restaurant.setName(request.getName());
        restaurant.setDescription(request.getDescription());
        restaurant.setAddress(request.getAddress());
        restaurant.setPhone(request.getPhone());
        restaurant.setImageUrl(request.getImageUrl());

        restaurantRepository.save(restaurant);

        return mapToResponse(restaurant);

    }
}
