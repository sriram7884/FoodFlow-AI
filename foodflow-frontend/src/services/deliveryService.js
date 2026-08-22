import api from "./api";

export const getAvailableDeliveries = async () => {

    const response = await api.get(
        "/delivery/orders/available"
    );

    return response.data;

};

export const getMyDeliveries = async () => {

    const response = await api.get(
        "/delivery/orders/my"
    );

    return response.data;

};

export const acceptDelivery = async (orderId) => {

    const response = await api.put(
        `/delivery/orders/${orderId}/accept`
    );

    return response.data;

};

export const pickupDelivery = async (orderId) => {

    const response = await api.put(
        `/delivery/orders/${orderId}/pickup`
    );

    return response.data;

};

export const deliverOrder = async (orderId) => {

    const response = await api.put(
        `/delivery/orders/${orderId}/deliver`
    );

    return response.data;

};