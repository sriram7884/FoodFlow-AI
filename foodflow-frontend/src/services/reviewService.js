import api from "./api";

export const createReview = async (orderId, rating, comment) => {

    const response = await api.post("/reviews", {
        orderId,
        rating,
        comment
    });

    return response.data;

};

export const getRestaurantReviews = async (restaurantId) => {

    const response = await api.get(
        `/reviews/restaurant/${restaurantId}`
    );

    return response.data;

};

export const getRestaurantRating = async (restaurantId) => {

    const response = await api.get(
        `/reviews/restaurant/${restaurantId}/rating`
    );

    return response.data;

};