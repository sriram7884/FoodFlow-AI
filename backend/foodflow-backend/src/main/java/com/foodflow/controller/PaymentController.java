package com.foodflow.controller;

import com.foodflow.dto.request.payment.PayRequest;
import com.foodflow.dto.response.ApiResponse;
import com.foodflow.dto.response.payment.PaymentResponse;
import com.foodflow.service.PaymentService;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.parameters.P;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/payments")
@RequiredArgsConstructor
@Tag(
        name = "Payment APIs",
        description = "Payment management"
)
public class PaymentController {

    private final PaymentService paymentService;

    @PostMapping("/pay")
    public ApiResponse<PaymentResponse> makePayment(@Valid @RequestBody PayRequest request , Authentication authentication) {
        return paymentService.makePayment(request,authentication);
    }

    @GetMapping("/{paymentId}")
    public ApiResponse<PaymentResponse> getPayment(@PathVariable Long paymentId , Authentication authentication){
        return paymentService.getPayment(paymentId,authentication);
    }

}
