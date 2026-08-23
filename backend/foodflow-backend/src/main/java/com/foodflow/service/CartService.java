package com.foodflow.service;

import com.foodflow.dto.request.cart.AddToCartRequest;
import com.foodflow.dto.request.cart.UpdateCartItemRequest;
import com.foodflow.dto.response.cart.CartItemResponse;
import com.foodflow.dto.response.cart.CartResponse;
import com.foodflow.entity.Cart;
import com.foodflow.entity.CartItem;
import com.foodflow.entity.MenuItem;
import com.foodflow.entity.User;
import com.foodflow.exception.*;
import com.foodflow.repository.CartItemRepository;
import com.foodflow.repository.CartRepository;
import com.foodflow.repository.MenuItemRepository;
import com.foodflow.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CartService {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final MenuItemRepository menuItemRepository;
    private final UserRepository userRepository;

    public String addToCart(
            AddToCartRequest request,
            Authentication authentication) {

        if (request.getQuantity() <= 0) {
            throw new IllegalArgumentException(
                    "Quantity must be greater than zero"
            );
        }

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new UserNotFoundException("User not found"));

        MenuItem menuItem = menuItemRepository
                .findById(request.getMenuItemId())
                .orElseThrow(() ->
                        new MenuItemNotFoundException(
                                "Menu Item not found"
                        ));

        if (!menuItem.isAvailable()) {
            throw new IllegalStateException(
                    "This menu item is currently unavailable"
            );
        }

        if (menuItem.getCategory() == null ||
                menuItem.getCategory().getRestaurant() == null) {

            throw new MenuItemNotFoundException(
                    "Menu item restaurant information not found"
            );
        }

        Cart cart = cartRepository.findByUserId(user.getId())
                .orElseGet(() -> {

                    Cart newCart = Cart.builder()
                            .user(user)
                            .restaurant(
                                    menuItem.getCategory().getRestaurant()
                            )
                            .build();

                    return cartRepository.save(newCart);

                });

        if (cart.getRestaurant() == null ||
                cart.getCartItems().isEmpty()) {

            cart.setRestaurant(
                    menuItem.getCategory().getRestaurant()
            );

            cartRepository.save(cart);

        } else if (
                !cart.getRestaurant()
                        .getId()
                        .equals(
                                menuItem.getCategory()
                                        .getRestaurant()
                                        .getId()
                        )
        ) {

            throw new RestaurantMismatchException(
                    "You can order from only one restaurant at a time"
            );

        }

        CartItem cartItem =
                cartItemRepository
                        .findByCartIdAndMenuItemId(
                                cart.getId(),
                                menuItem.getId()
                        )
                        .orElse(null);

        if (cartItem != null) {

            cartItem.setQuantity(
                    cartItem.getQuantity() +
                            request.getQuantity()
            );

        } else {

            cartItem = CartItem.builder()
                    .cart(cart)
                    .menuItem(menuItem)
                    .quantity(request.getQuantity())
                    .build();

        }

        cartItemRepository.save(cartItem);

        return "Item added to cart successfully";
    }

    public CartResponse getCart(Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new UserNotFoundException("User not found"));

        Cart cart = cartRepository
                .findByUserId(user.getId())
                .orElseThrow(() ->
                        new CartNotFoundException("Cart is Empty"));

        if (cart.getCartItems().isEmpty()) {

            throw new CartNotFoundException("Cart is Empty");

        }

        List<CartItemResponse> itemResponses =
                cart.getCartItems()
                        .stream()
                        .map(cartItem -> {

                            BigDecimal subtotal =
                                    cartItem.getMenuItem()
                                            .getPrice()
                                            .multiply(
                                                    BigDecimal.valueOf(
                                                            cartItem.getQuantity()
                                                    )
                                            );

                            return CartItemResponse.builder()
                                    .menuItemId(
                                            cartItem.getMenuItem().getId()
                                    )
                                    .name(
                                            cartItem.getMenuItem().getName()
                                    )
                                    .price(
                                            cartItem.getMenuItem().getPrice()
                                    )
                                    .quantity(
                                            cartItem.getQuantity()
                                    )
                                    .subtotal(subtotal)
                                    .build();

                        })
                        .toList();

        BigDecimal total =
                itemResponses.stream()
                        .map(item ->
                                item.getSubtotal() == null
                                        ? BigDecimal.ZERO
                                        : item.getSubtotal()
                        )
                        .reduce(
                                BigDecimal.ZERO,
                                BigDecimal::add
                        );

        return CartResponse.builder()
                .restaurantName(
                        cart.getRestaurant() != null
                                ? cart.getRestaurant().getName()
                                : null
                )
                .items(itemResponses)
                .totalAmount(total)
                .build();
    }

    public String updateCartItem(
            Long cartItemId,
            UpdateCartItemRequest request,
            Authentication authentication) {

        if (request.getQuantity() <= 0) {
            throw new IllegalArgumentException(
                    "Quantity must be greater than zero"
            );
        }

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new UserNotFoundException("User not found"));

        Cart cart = cartRepository.findByUserId(user.getId())
                .orElseThrow(() ->
                        new CartNotFoundException("Cart not found"));

        CartItem cartItem =
                cartItemRepository.findById(cartItemId)
                        .orElseThrow(() ->
                                new CartNotFoundException(
                                        "Cart Item not found"
                                ));

        if (!cartItem.getCart().getId().equals(cart.getId())) {

            throw new UnauthorizedCartAccessException(
                    "You are not authorized to update this cart item"
            );

        }

        if (!cartItem.getMenuItem().isAvailable()) {
            throw new IllegalStateException(
                    "This menu item is currently unavailable"
            );
        }

        cartItem.setQuantity(request.getQuantity());

        cartItemRepository.save(cartItem);

        return "Cart Item updated successfully";
    }

    public String removeCartItem(
            Long cartItemId,
            Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new UserNotFoundException("User not found"));

        Cart cart = cartRepository.findByUserId(user.getId())
                .orElseThrow(() ->
                        new CartNotFoundException("Cart not found"));

        CartItem cartItem =
                cartItemRepository.findById(cartItemId)
                        .orElseThrow(() ->
                                new CartNotFoundException(
                                        "Cart Item not found"
                                ));

        if (!cartItem.getCart().getId().equals(cart.getId())) {

            throw new UnauthorizedCartAccessException(
                    "You are not authorized to remove this cart item."
            );

        }

        cartItemRepository.delete(cartItem);

        cartItemRepository.flush();

        if (cartItemRepository.countByCartId(cart.getId()) == 0) {

            cart.setRestaurant(null);

            cartRepository.save(cart);

        }

        return "Cart item removed successfully";
    }

    public String clearCart(Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new UserNotFoundException("User not found"));

        Cart cart = cartRepository.findByUserId(user.getId())
                .orElseThrow(() ->
                        new CartNotFoundException("Cart not found"));

        cart.getCartItems().clear();

        cart.setRestaurant(null);

        cartRepository.save(cart);

        return "Cart cleared successfully.";
    }
}
