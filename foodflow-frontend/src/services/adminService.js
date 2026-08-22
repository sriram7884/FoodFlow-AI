import api from "./api";

export const getDashboard = async () => {
    const response = await api.get("/admin/dashboard");
    return response.data.data;
};

export const getPendingRestaurants = async () => {
    const response = await api.get("/admin/restaurants/pending");
    return response.data;
};

export const getAllRestaurants = async () => {
    const response = await api.get("/admin/restaurants");
    return response.data;
};

export const approveRestaurant = async (id) => {
    const response = await api.put(`/admin/restaurants/${id}/approve`);
    return response.data;
};

export const rejectRestaurant = async (id) => {
    const response = await api.put(`/admin/restaurants/${id}/reject`);
    return response.data;
};

export const blockRestaurant = async (id) => {
    const response = await api.put(`/admin/restaurants/${id}/block`);
    return response.data;
};

export const unblockRestaurant = async (id) => {
    const response = await api.put(`/admin/restaurants/${id}/unblock`);
    return response.data;
};

export const getAllUsers = async () => {
    const response = await api.get("/admin/users");
    return response.data;
};

export const getAllOrders = () => {
    return api.get("/admin/orders");
};