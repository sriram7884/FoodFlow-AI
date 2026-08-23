package com.foodflow.service;

import com.foodflow.dto.request.payment.PayRequest;
import com.foodflow.dto.response.ApiResponse;
import com.foodflow.dto.response.payment.PaymentResponse;
import com.foodflow.entity.*;
import com.foodflow.exception.OrderNotFoundException;
import com.foodflow.exception.PaymentNotFoundException;
import com.foodflow.exception.UserNotFoundException;
import com.foodflow.repository.FoodOrderRepository;
import com.foodflow.repository.PaymentRepository;
import com.foodflow.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final FoodOrderRepository foodOrderRepository;
    private final UserRepository userRepository;

    public ApiResponse<PaymentResponse> makePayment(PayRequest request , Authentication authentication){

        String email = authentication.getName();

        User customer = userRepository.findByEmail(email)
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        FoodOrder order = foodOrderRepository
                .findByIdAndCustomerId(request.getOrderId(), customer.getId())
                .orElseThrow(() -> new OrderNotFoundException("Order not found"));

        paymentRepository.findByFoodOrderId(order.getId())
                .ifPresent(payment -> {
                    throw new RuntimeException("Payment already completed for this order");
                });



        Payment payment = Payment.builder()
                .foodOrder(order)
                .amount(order.getTotalAmount())
                .status(PaymentStatus.SUCCESS)
                .paymentTime(LocalDateTime.now())
                .build();

        Payment savedPayment = paymentRepository.save(payment);

        PaymentResponse response = PaymentResponse.builder()
                .paymentId(savedPayment.getId())
                .orderId(order.getId())
                .amount(savedPayment.getAmount())
                .status(savedPayment.getStatus())
                .paymentTime(savedPayment.getPaymentTime())
                .build();
        if (order.getStatus() == OrderStatus.CANCELLED) {
            throw new RuntimeException(
                    "Payment cannot be made for a cancelled order"
            );
        }

        return ApiResponse.<PaymentResponse>builder()
                .success(true)
                .message("Payment completed successfully")
                .data(response)
                .build();
    }

    public ApiResponse<PaymentResponse> getPayment(Long paymentId , Authentication authentication){

        String email = authentication.getName();

        User customer = userRepository.findByEmail(email)
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        Payment payment = paymentRepository.findById(paymentId)
                .orElseThrow(() -> new PaymentNotFoundException("Payment not found"));

        if(!payment.getFoodOrder().getCustomer().getId().equals(customer.getId())){
            throw new RuntimeException("Unauthorized access");
        }

        PaymentResponse response = PaymentResponse.builder()
                .paymentId(payment.getId())
                .orderId(payment.getFoodOrder().getId())
                .amount(payment.getAmount())
                .status(payment.getStatus())
                .paymentTime(payment.getPaymentTime())
                .build();

        return ApiResponse.<PaymentResponse>builder()
                .success(true)
                .message("Payment fetched successfully")
                .data(response)
                .build();

    }

}
