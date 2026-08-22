package com.foodflow.controller;

import com.foodflow.dto.request.cart.AddToCartRequest;
import com.foodflow.dto.request.cart.UpdateCartItemRequest;
import com.foodflow.dto.response.cart.CartResponse;
import com.foodflow.service.CartService;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
@Tag(
        name = "Cart APIs",
        description = "Customer shopping cart"
)
public class CartController {

    private final CartService cartService;

    @PostMapping("/items")
    public String addToCart(@Valid @RequestBody AddToCartRequest request, Authentication authentication){
        return cartService.addToCart(request,authentication);
    }

    @GetMapping
    public CartResponse getCart(Authentication authentication){
        return cartService.getCart(authentication);
    }

    @PutMapping("/items/{cartItemId}")
    public String updateCartItem(@PathVariable Long cartItemId, @Valid @RequestBody UpdateCartItemRequest request,Authentication authentication){

        return cartService.updateCartItem(cartItemId,request,authentication);

    }

    @DeleteMapping("/items/{cartItemId}")
    public String removeCartItem(@PathVariable Long cartItemId , Authentication authentication){
        return cartService.removeCartItem(cartItemId,authentication);
    }

    @DeleteMapping("/clear")
    public String clearCart(Authentication authentication){
        return cartService.clearCart(authentication);
    }

}
