package com.foodflow.dto.response.user;

import com.foodflow.entity.Role;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class UserProfileResponse {

    private String name;

    private String email;

    private Role role;

    private LocalDateTime createdAt;

}
