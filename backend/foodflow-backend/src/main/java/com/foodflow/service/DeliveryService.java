package com.foodflow.service;

import com.foodflow.dto.response.delivery.DeliveryOrderResponse;
import com.foodflow.entity.*;
import com.foodflow.exception.UserNotFoundException;
import com.foodflow.repository.DeliveryAssignmentRepository;
import com.foodflow.repository.FoodOrderRepository;
import com.foodflow.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class DeliveryService {

    private final UserRepository userRepository;
    private final FoodOrderRepository foodOrderRepository;
    private final DeliveryAssignmentRepository deliveryAssignmentRepository;
    private final NotificationService notificationService;

    public List<DeliveryOrderResponse> getAvailableOrders() {

        return foodOrderRepository.findAll()
                .stream()
                .filter(order -> order.getStatus() == OrderStatus.READY)
                .filter(order ->
                        !deliveryAssignmentRepository
                                .existsByOrderId(order.getId())
                )
                .map(order ->
                        DeliveryOrderResponse.builder()
                                .orderId(order.getId())
                                .restaurantName(
                                        order.getRestaurant().getName()
                                )
                                .restaurantAddress(
                                        order.getRestaurant().getAddress()
                                )
                                .deliveryAddress(
                                        order.getDeliveryAddress()
                                )
                                .customerName(
                                        order.getCustomer().getName()
                                )
                                .customerEmail(
                                        order.getCustomer().getEmail()
                                )
                                .totalAmount(
                                        order.getTotalAmount()
                                )
                                .orderStatus(
                                        order.getStatus()
                                )
                                .deliveryStatus(null)
                                .orderTime(
                                        order.getOrderTime()
                                )
                                .build()
                )
                .toList();
    }

    public List<DeliveryOrderResponse> getMyDeliveries(
            Authentication authentication) {

        User deliveryBoy = getDeliveryBoy(authentication);

        return deliveryAssignmentRepository
                .findByDeliveryBoyIdOrderByAssignedAtDesc(
                        deliveryBoy.getId()
                )
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Transactional
    public DeliveryOrderResponse acceptOrder(
            Long orderId,
            Authentication authentication) {

        User deliveryBoy = getDeliveryBoy(authentication);

        FoodOrder order = foodOrderRepository.findById(orderId)
                .orElseThrow(() ->
                        new RuntimeException("Order not found"));

        if (order.getStatus() != OrderStatus.READY) {

            throw new RuntimeException(
                    "Only ready orders can be accepted for delivery"
            );

        }

        if (deliveryAssignmentRepository.existsByOrderId(orderId)) {

            throw new RuntimeException(
                    "This order has already been assigned"
            );

        }

        DeliveryAssignment assignment =
                DeliveryAssignment.builder()
                        .order(order)
                        .deliveryBoy(deliveryBoy)
                        .status(
                                DeliveryAssignmentStatus.ACCEPTED
                        )
                        .assignedAt(LocalDateTime.now())
                        .build();

        deliveryAssignmentRepository.save(assignment);

        order.setStatus(OrderStatus.OUT_FOR_DELIVERY);

        foodOrderRepository.save(order);

        notificationService.createNotification(
                order.getCustomer(),
                "Delivery Assigned",
                "Your order #" + order.getId()
                        + " has been assigned to a delivery partner."
        );

        return mapToResponse(assignment);
    }

    @Transactional
    public DeliveryOrderResponse pickupOrder(
            Long orderId,
            Authentication authentication) {

        User deliveryBoy = getDeliveryBoy(authentication);

        DeliveryAssignment assignment =
                deliveryAssignmentRepository
                        .findByOrderId(orderId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Delivery assignment not found"
                                ));

        if (!assignment.getDeliveryBoy().getId()
                .equals(deliveryBoy.getId())) {

            throw new RuntimeException(
                    "You are not assigned to this order"
            );
        }

        if (assignment.getStatus()
                != DeliveryAssignmentStatus.ACCEPTED) {

            throw new RuntimeException(
                    "Order cannot be picked up"
            );
        }

        assignment.setStatus(
                DeliveryAssignmentStatus.PICKED_UP
        );

        assignment.setPickedUpAt(
                LocalDateTime.now()
        );

        deliveryAssignmentRepository.save(assignment);

        notificationService.createNotification(
                assignment.getOrder().getCustomer(),
                "Order Picked Up",
                "Your order #" + orderId
                        + " has been picked up."
        );

        return mapToResponse(assignment);
    }

    @Transactional
    public DeliveryOrderResponse deliverOrder(
            Long orderId,
            Authentication authentication) {

        User deliveryBoy = getDeliveryBoy(authentication);

        DeliveryAssignment assignment =
                deliveryAssignmentRepository
                        .findByOrderId(orderId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Delivery assignment not found"
                                ));

        if (!assignment.getDeliveryBoy().getId()
                .equals(deliveryBoy.getId())) {

            throw new RuntimeException(
                    "You are not assigned to this order"
            );
        }

        if (assignment.getStatus()
                != DeliveryAssignmentStatus.PICKED_UP) {

            throw new RuntimeException(
                    "Order must be picked up before delivery"
            );
        }

        assignment.setStatus(
                DeliveryAssignmentStatus.DELIVERED
        );

        assignment.setDeliveredAt(
                LocalDateTime.now()
        );

        deliveryAssignmentRepository.save(assignment);

        FoodOrder order = assignment.getOrder();

        order.setStatus(OrderStatus.DELIVERED);

        foodOrderRepository.save(order);

        notificationService.createNotification(
                order.getCustomer(),
                "Order Delivered",
                "Your order #" + orderId
                        + " has been delivered successfully."
        );

        return mapToResponse(assignment);
    }

    private User getDeliveryBoy(
            Authentication authentication) {

        String email = authentication.getName();

        User deliveryBoy = userRepository
                .findByEmail(email)
                .orElseThrow(() ->
                        new UserNotFoundException(
                                "User not found"
                        ));

        if (deliveryBoy.getRole()
                != Role.DELIVERY_BOY) {

            throw new RuntimeException(
                    "Access denied. Delivery Boy role required."
            );
        }

        return deliveryBoy;
    }

    private DeliveryOrderResponse mapToResponse(
            DeliveryAssignment assignment) {

        FoodOrder order = assignment.getOrder();

        return DeliveryOrderResponse.builder()
                .orderId(order.getId())
                .restaurantName(
                        order.getRestaurant().getName()
                )
                .restaurantAddress(
                        order.getRestaurant().getAddress()
                )
                .deliveryAddress(
                        order.getDeliveryAddress()
                )
                .customerName(
                        order.getCustomer().getName()
                )
                .customerEmail(
                        order.getCustomer().getEmail()
                )
                .totalAmount(
                        order.getTotalAmount()
                )
                .orderStatus(
                        order.getStatus()
                )
                .deliveryStatus(
                        assignment.getStatus()
                )
                .orderTime(
                        order.getOrderTime()
                )
                .assignedAt(
                        assignment.getAssignedAt()
                )
                .pickedUpAt(
                        assignment.getPickedUpAt()
                )
                .deliveredAt(
                        assignment.getDeliveredAt()
                )
                .build();
    }

}