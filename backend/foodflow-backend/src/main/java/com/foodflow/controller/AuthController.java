package com.foodflow.controller;

import com.foodflow.dto.request.LoginRequest;
import com.foodflow.dto.request.RegisterRequest;
import com.foodflow.dto.response.AuthResponse;
import com.foodflow.service.AuthService;
import com.foodflow.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("api/auth")
@RequiredArgsConstructor
@Tag(
        name = "Authentication APIs",
        description = "User registration and login"
)
public class AuthController {

    private final AuthService authService;

    @Operation(summary = "Register a new user")
    @PostMapping("/register")
    public String register(@RequestBody RegisterRequest request){
        return authService.register(request);
    }

    @Operation(summary = "Login user and generate JWT")
    @PostMapping("/login")
    public AuthResponse login(@RequestBody LoginRequest request){

        return authService.login(request);

    }

}
