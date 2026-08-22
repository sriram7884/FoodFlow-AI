import api from "./api";

export const addToCart = async (menuItemId, quantity = 1) => {

    try {

        const response = await api.post("/cart/items", {
            menuItemId,
            quantity
        });

        return response.data;

    } catch (error) {

        console.error("Failed to add item to cart", error);

        throw error;

    }

};

export const getCart = async () => {

    try {

        const response = await api.get("/cart");

        return response.data;

    } catch (error) {

        console.error("Failed to fetch cart", error);

        throw error;

    }

};

export const updateCartItem = async (cartItemId, quantity) => {

    try {

        const response = await api.put(`/cart/items/${cartItemId}`, {
            quantity
        });

        return response.data;

    } catch (error) {

        console.error("Failed to update cart item", error);

        throw error;

    }

};

export const removeCartItem = async (cartItemId) => {

    try {

        const response = await api.delete(`/cart/items/${cartItemId}`);

        return response.data;

    } catch (error) {

        console.error("Failed to remove cart item", error);

        throw error;

    }

};

export const clearCart = async () => {

    try {

        const response = await api.delete("/cart/clear");

        return response.data;

    } catch (error) {

        console.error("Failed to clear cart", error);

        throw error;

    }

};