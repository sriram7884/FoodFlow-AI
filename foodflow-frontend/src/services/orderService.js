import api from "./api";

export const checkout = async (deliveryAddress) => {

    try {

        const response = await api.post("/orders/checkout", {
            deliveryAddress
        });

        return response.data;

    } catch (error) {

        console.error("Checkout failed", error);

        throw error;

    }

};

export const getOrders = async () => {

    try {

        const response = await api.get("/orders");

        return response.data;

    } catch (error) {

        console.error("Failed to fetch orders", error);

        throw error;

    }

};

export const getOrderById = async (orderId) => {

    try {

        const response = await api.get(`/orders/${orderId}`);

        return response.data;

    } catch (error) {

        console.error("Failed to fetch order details", error);

        throw error;

    }

};

export const cancelOrder = async (orderId) => {

    try {

        const response = await api.put(`/orders/${orderId}/cancel`);

        return response.data;

    } catch (error) {

        console.error("Failed to cancel order", error);

        throw error;

    }

};