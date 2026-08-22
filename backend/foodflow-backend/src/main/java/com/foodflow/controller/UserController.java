package com.foodflow.controller;

import com.foodflow.dto.request.ChangePasswordRequest;
import com.foodflow.dto.request.UpdateProfileRequest;
import com.foodflow.dto.response.ApiResponse;
import com.foodflow.dto.response.user.UserProfileResponse;
import com.foodflow.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("api/user")
@RequiredArgsConstructor
@Tag(
        name = "User APIs",
        description = "Manage User profile and Password"
)
public class UserController {

    private final UserService userService;

    @Operation(summary = "Get logged-in user profile")
    @GetMapping("/profile")
    public ApiResponse<UserProfileResponse> getProfile(Authentication authentication){

        return new ApiResponse<>(
                true,
                "Profile fetched successfully",
                userService.getProfile(authentication.getName())
        );
    }

    @Operation(summary = "Update user profile")
    @PutMapping("/profile")
    public ApiResponse<UserProfileResponse> updateProfile(
            Authentication authentication,
            @RequestBody UpdateProfileRequest request){

        return new ApiResponse<>(
                true,
                "Profile updated successfully",
                userService.updateProfile(authentication.getName(), request)
        );
    }

    @Operation(summary = "Change user password")
    @PutMapping("/change-password")
    public ApiResponse<String> changePassword(
            Authentication authentication,
            @RequestBody ChangePasswordRequest request){

        userService.changePassword(authentication.getName(), request);

        return new ApiResponse<>(
                true,
                "Password changed successfully",
                null
        );
    }

}
