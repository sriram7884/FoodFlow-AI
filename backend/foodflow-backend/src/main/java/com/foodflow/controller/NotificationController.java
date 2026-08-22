package com.foodflow.controller;

import com.foodflow.dto.response.ApiResponse;
import com.foodflow.dto.response.notification.NotificationResponse;
import com.foodflow.service.NotificationService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
@Tag(
        name = "Notification APIs",
        description = "User notifications"
)
public class NotificationController {

    private final NotificationService notificationService;

    @GetMapping
    public ApiResponse<List<NotificationResponse>> getMyNotifications(
            Authentication authentication){

        return new ApiResponse<>(
                true,
                "Notifications fetched successfully",
                notificationService.getMyNotifications(authentication)
        );
    }

    @PutMapping("/{id}/read")
    public ApiResponse<String> markAsRead(
            @PathVariable Long id,
            Authentication authentication){

        return new ApiResponse<>(
                true,
                notificationService.markAsRead(id, authentication),
                null
        );
    }

    @PutMapping("/read-all")
    public ApiResponse<String> markAllAsRead(
            Authentication authentication){

        return new ApiResponse<>(
                true,
                notificationService.markAllAsRead(authentication),
                null
        );
    }

}
