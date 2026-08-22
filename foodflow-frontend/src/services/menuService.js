import api from "./api";

export const getRestaurantMenu = async (restaurantId) => {

    try {

        const response = await api.get(
            `/restaurants/${restaurantId}/menu`
        );

        return response.data;

    } catch (error) {

        console.error("Failed to fetch restaurant menu", error);

        throw error;

    }

};