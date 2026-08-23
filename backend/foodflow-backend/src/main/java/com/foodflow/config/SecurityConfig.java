package com.foodflow.config;

import com.foodflow.security.JwtAuthenticationFilter;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

@Configuration
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtFilter;

    @Value("${FRONTEND_URL:http://localhost:5173}")
    private String frontendUrl;

    @Bean
    public PasswordEncoder passwordEncoder() {

        return new BCryptPasswordEncoder();

    }

    @Bean
    public AuthenticationManager authenticationManager(
            AuthenticationConfiguration config) throws Exception {

        return config.getAuthenticationManager();

    }

    @Bean
    public SecurityFilterChain securityFilterChain(
            HttpSecurity http) throws Exception {

        http
                .csrf(csrf -> csrf.disable())

                .cors(Customizer.withDefaults())

                .sessionManagement(session ->
                        session.sessionCreationPolicy(
                                SessionCreationPolicy.STATELESS
                        )
                )

                .authorizeHttpRequests(auth ->
                        auth

                                // Public authentication
                                .requestMatchers(
                                        "/api/auth/**"
                                )
                                .permitAll()

                                // Public Swagger/OpenAPI
                                .requestMatchers(
                                        "/swagger-ui/**",
                                        "/swagger-ui.html",
                                        "/v3/api-docs/**",
                                        "/v3/api-docs",
                                        "/webjars/**"
                                )
                                .permitAll()

                                // Public health check
                                .requestMatchers(
                                        "/health"
                                )
                                .permitAll()

                                // Admin APIs
                                .requestMatchers(
                                        "/api/admin/**"
                                )
                                .hasAuthority("ADMIN")

                                // Delivery Boy APIs
                                .requestMatchers(
                                        "/api/delivery/**"
                                )
                                .hasAuthority("DELIVERY_BOY")

                                // Restaurant owner APIs
                                .requestMatchers(
                                        HttpMethod.POST,
                                        "/api/restaurants"
                                )
                                .hasAuthority("RESTAURANT_OWNER")

                                .requestMatchers(
                                        HttpMethod.GET,
                                        "/api/restaurants/dashboard",
                                        "/api/restaurants/me"
                                )
                                .hasAuthority("RESTAURANT_OWNER")

                                .requestMatchers(
                                        HttpMethod.PUT,
                                        "/api/restaurants/me"
                                )
                                .hasAuthority("RESTAURANT_OWNER")

                                // Restaurant owner category management
                                .requestMatchers(
                                        HttpMethod.POST,
                                        "/api/restaurants/*/categories"
                                )
                                .hasAuthority("RESTAURANT_OWNER")

                                .requestMatchers(
                                        HttpMethod.PUT,
                                        "/api/restaurants/categories/*"
                                )
                                .hasAuthority("RESTAURANT_OWNER")

                                .requestMatchers(
                                        HttpMethod.DELETE,
                                        "/api/restaurants/categories/*"
                                )
                                .hasAuthority("RESTAURANT_OWNER")

                                // Restaurant owner menu item management
                                .requestMatchers(
                                        HttpMethod.POST,
                                        "/api/categories/*/items"
                                )
                                .hasAuthority("RESTAURANT_OWNER")

                                .requestMatchers(
                                        HttpMethod.PUT,
                                        "/api/categories/items/*"
                                )
                                .hasAuthority("RESTAURANT_OWNER")

                                .requestMatchers(
                                        HttpMethod.DELETE,
                                        "/api/categories/items/*"
                                )
                                .hasAuthority("RESTAURANT_OWNER")

                                .requestMatchers(
                                        HttpMethod.PATCH,
                                        "/api/categories/items/*/availability"
                                )
                                .hasAuthority("RESTAURANT_OWNER")

                                // Public restaurant browsing
                                .requestMatchers(
                                        HttpMethod.GET,
                                        "/api/restaurants",
                                        "/api/restaurants/*"
                                )
                                .permitAll()

                                // Public menu browsing
                                .requestMatchers(
                                        HttpMethod.GET,
                                        "/api/restaurants/*/menu",
                                        "/api/restaurants/*/menu/**",
                                        "/api/restaurants/*/categories",
                                        "/api/categories/*/items"
                                )
                                .permitAll()

                                // Everything else requires authentication
                                .anyRequest()
                                .authenticated()
                )

                .addFilterBefore(
                        jwtFilter,
                        UsernamePasswordAuthenticationFilter.class
                );

        return http.build();

    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration configuration =
                new CorsConfiguration();

        configuration.setAllowedOrigins(
                List.of(frontendUrl)
        );

        configuration.setAllowedMethods(
                List.of(
                        "GET",
                        "POST",
                        "PUT",
                        "DELETE",
                        "PATCH",
                        "OPTIONS"
                )
        );

        configuration.setAllowedHeaders(
                List.of("*")
        );

        configuration.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source =
                new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration(
                "/**",
                configuration
        );

        return source;

    }

}