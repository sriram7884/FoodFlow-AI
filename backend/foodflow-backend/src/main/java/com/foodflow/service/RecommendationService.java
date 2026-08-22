package com.foodflow.service;

import com.foodflow.dto.response.recommendation.RecommendationResponse;
import com.foodflow.entity.FoodOrder;
import com.foodflow.entity.MenuItem;
import com.foodflow.entity.OrderItem;
import com.foodflow.entity.User;
import com.foodflow.exception.UserNotFoundException;
import com.foodflow.repository.FoodOrderRepository;
import com.foodflow.repository.MenuItemRepository;
import com.foodflow.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
@RequiredArgsConstructor
public class RecommendationService {

    private final UserRepository userRepository;
    private final FoodOrderRepository foodOrderRepository;
    private final MenuItemRepository menuItemRepository;

    public List<RecommendationResponse> getRecommendations(
            Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository
                .findByEmail(email)
                .orElseThrow(() ->
                        new UserNotFoundException("User not found"));

        List<FoodOrder> orders =
                foodOrderRepository.findByCustomerId(user.getId());

        if (orders.isEmpty()) {
            return getFallbackRecommendations();
        }

        Map<Long, Integer> itemFrequency = new HashMap<>();

        Map<Long, Integer> categoryFrequency = new HashMap<>();

        Map<Long, Integer> restaurantFrequency = new HashMap<>();

        Set<Long> orderedItemIds = new HashSet<>();

        for (FoodOrder order : orders) {

            if (order.getOrderItems() == null) {
                continue;
            }

            for (OrderItem orderItem : order.getOrderItems()) {

                MenuItem menuItem = orderItem.getMenuItem();

                if (menuItem == null) {
                    continue;
                }

                int quantity =
                        orderItem.getQuantity() == null
                                ? 1
                                : orderItem.getQuantity();

                Long itemId = menuItem.getId();

                orderedItemIds.add(itemId);

                itemFrequency.merge(
                        itemId,
                        quantity,
                        Integer::sum
                );

                if (menuItem.getCategory() != null) {

                    Long categoryId =
                            menuItem.getCategory().getId();

                    categoryFrequency.merge(
                            categoryId,
                            quantity,
                            Integer::sum
                    );

                    if (menuItem.getCategory().getRestaurant() != null) {

                        Long restaurantId =
                                menuItem
                                        .getCategory()
                                        .getRestaurant()
                                        .getId();

                        restaurantFrequency.merge(
                                restaurantId,
                                quantity,
                                Integer::sum
                        );
                    }
                }
            }
        }

        List<MenuItem> candidates =
                menuItemRepository.findAll()
                        .stream()
                        .filter(MenuItem::isAvailable)
                        .filter(item ->
                                !orderedItemIds.contains(item.getId()))
                        .filter(item ->
                                item.getCategory() != null)
                        .toList();

        List<ScoredRecommendation> scoredRecommendations =
                new ArrayList<>();

        for (MenuItem item : candidates) {

            long score = 0;

            Long categoryId =
                    item.getCategory().getId();

            Integer categoryScore =
                    categoryFrequency.getOrDefault(
                            categoryId,
                            0
                    );

            score += categoryScore * 5L;

            Long restaurantId = null;

            if (item.getCategory().getRestaurant() != null) {

                restaurantId =
                        item
                                .getCategory()
                                .getRestaurant()
                                .getId();
            }

            if (restaurantId != null) {

                Integer restaurantScore =
                        restaurantFrequency.getOrDefault(
                                restaurantId,
                                0
                        );

                score += restaurantScore * 3L;
            }

            String itemName =
                    item.getName() == null
                            ? ""
                            : item.getName().toLowerCase();

            for (Map.Entry<Long, Integer> entry :
                    itemFrequency.entrySet()) {

                Long orderedItemId = entry.getKey();

                MenuItem orderedItem =
                        menuItemRepository
                                .findById(orderedItemId)
                                .orElse(null);

                if (orderedItem == null) {
                    continue;
                }

                String orderedName =
                        orderedItem.getName() == null
                                ? ""
                                : orderedItem
                                .getName()
                                .toLowerCase();

                if (sharesKeyword(
                        itemName,
                        orderedName
                )) {

                    score += entry.getValue() * 2L;

                }
            }

            scoredRecommendations.add(
                    new ScoredRecommendation(
                            item,
                            score
                    )
            );
        }

        scoredRecommendations.sort(
                Comparator
                        .comparingLong(
                                ScoredRecommendation::score
                        )
                        .reversed()
                        .thenComparing(
                                recommendation ->
                                        recommendation
                                                .item()
                                                .getName(),
                                String.CASE_INSENSITIVE_ORDER
                        )
        );

        List<RecommendationResponse> recommendations =
                new ArrayList<>();

        Set<Long> usedRestaurants = new HashSet<>();

        for (ScoredRecommendation recommendation :
                scoredRecommendations) {

            MenuItem item =
                    recommendation.item();

            Long restaurantId = null;

            if (item.getCategory() != null &&
                    item.getCategory().getRestaurant() != null) {

                restaurantId =
                        item
                                .getCategory()
                                .getRestaurant()
                                .getId();
            }

            if (restaurantId != null &&
                    usedRestaurants.contains(restaurantId) &&
                    recommendations.size() < 4) {

                continue;
            }

            recommendations.add(
                    mapToResponse(item)
            );

            if (restaurantId != null) {
                usedRestaurants.add(restaurantId);
            }

            if (recommendations.size() == 8) {
                break;
            }
        }

        if (recommendations.isEmpty()) {
            return getFallbackRecommendations();
        }

        return recommendations;
    }

    private boolean sharesKeyword(
            String first,
            String second) {

        String[] firstWords =
                first.split("\\s+");

        String[] secondWords =
                second.split("\\s+");

        for (String firstWord : firstWords) {

            if (firstWord.length() < 4) {
                continue;
            }

            for (String secondWord : secondWords) {

                if (secondWord.length() < 4) {
                    continue;
                }

                if (firstWord.equals(secondWord)) {
                    return true;
                }
            }
        }

        return false;
    }

    private List<RecommendationResponse>
    getFallbackRecommendations() {

        return menuItemRepository.findAll()
                .stream()
                .filter(MenuItem::isAvailable)
                .sorted(
                        Comparator.comparing(
                                MenuItem::getName,
                                String.CASE_INSENSITIVE_ORDER
                        )
                )
                .limit(8)
                .map(this::mapToResponse)
                .toList();
    }

    private RecommendationResponse mapToResponse(
            MenuItem menuItem) {

        return RecommendationResponse.builder()
                .id(menuItem.getId())
                .name(menuItem.getName())
                .description(menuItem.getDescription())
                .price(menuItem.getPrice())
                .imageUrl(menuItem.getImageUrl())
                .available(menuItem.isAvailable())
                .categoryName(
                        menuItem.getCategory() != null
                                ? menuItem
                                .getCategory()
                                .getName()
                                : null
                )
                .restaurantName(
                        menuItem.getCategory() != null &&
                                menuItem
                                        .getCategory()
                                        .getRestaurant() != null
                                ? menuItem
                                .getCategory()
                                .getRestaurant()
                                .getName()
                                : null
                )
                .restaurantId(
                        menuItem.getCategory() != null &&
                                menuItem
                                        .getCategory()
                                        .getRestaurant() != null
                                ? menuItem
                                .getCategory()
                                .getRestaurant()
                                .getId()
                                : null
                )
                .build();
    }

    private record ScoredRecommendation(
            MenuItem item,
            long score
    ) {
    }
}