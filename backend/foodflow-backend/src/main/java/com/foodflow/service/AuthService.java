package com.foodflow.service;

import com.foodflow.dto.request.LoginRequest;
import com.foodflow.dto.request.RegisterRequest;
import com.foodflow.dto.response.AuthResponse;
import com.foodflow.entity.Role;
import com.foodflow.entity.User;
import com.foodflow.repository.UserRepository;
import com.foodflow.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;

    private final PasswordEncoder passwordEncoder;

    private final JwtService jwtService;

    public String register(RegisterRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            return "Email already exists";
        }

        Role role = request.getRole();

        if (role != Role.CUSTOMER &&
                role != Role.RESTAURANT_OWNER) {

            role = Role.CUSTOMER;
        }

        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(
                        passwordEncoder.encode(
                                request.getPassword()
                        )
                )
                .role(role)
                .createdAt(LocalDateTime.now())
                .build();

        userRepository.save(user);

        return "User Registered Successfully";
    }

    public AuthResponse login(LoginRequest request) {

        User user = userRepository
                .findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new RuntimeException(
                                "User not found"
                        ));

        if (!passwordEncoder.matches(
                request.getPassword(),
                user.getPassword()
        )) {
            throw new RuntimeException(
                    "Invalid Password"
            );
        }

        return new AuthResponse(
                jwtService.generateToken(
                        user.getEmail()
                ),
                user.getRole()
        );
    }
}