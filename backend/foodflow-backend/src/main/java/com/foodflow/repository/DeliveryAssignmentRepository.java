package com.foodflow.repository;

import com.foodflow.entity.DeliveryAssignment;
import com.foodflow.entity.DeliveryAssignmentStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface DeliveryAssignmentRepository
        extends JpaRepository<DeliveryAssignment, Long> {

    Optional<DeliveryAssignment> findByOrderId(Long orderId);

    List<DeliveryAssignment> findByDeliveryBoyIdAndStatusOrderByAssignedAtDesc(
            Long deliveryBoyId,
            DeliveryAssignmentStatus status
    );

    List<DeliveryAssignment> findByDeliveryBoyIdOrderByAssignedAtDesc(
            Long deliveryBoyId
    );

    boolean existsByOrderId(Long orderId);

}