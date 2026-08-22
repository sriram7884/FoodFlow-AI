import api from "./api";

/* ===========================
   CUSTOMER APIs
=========================== */

export const getRestaurants = async () => {

    const response = await api.get("/restaurants");

    return response.data;

};

export const getRestaurantById = async (id) => {

    const response = await api.get(`/restaurants/${id}`);

    return response.data;

};

/* ===========================
   RESTAURANT APIs
=========================== */

export const getRestaurantDashboard = async () => {

    const response = await api.get("/restaurants/dashboard");

    return response.data;

};

export const getMyRestaurant = async () => {

    const response = await api.get("/restaurants/me");

    return response.data;

};

export const createRestaurant = async (data) => {

    const response = await api.post("/restaurants", data);

    return response.data;

};

export const updateRestaurant = async (data) => {

    const response = await api.put("/restaurants/me", data);

    return response.data;

};

/* ===========================
   CATEGORY APIs
=========================== */

export const getCategories = async (restaurantId) => {

    const response = await api.get(
        `/restaurants/${restaurantId}/categories`
    );

    return response.data;

};

export const createCategory = async (restaurantId, data) => {

    const response = await api.post(
        `/restaurants/${restaurantId}/categories`,
        data
    );

    return response.data;

};

export const updateCategory = async (categoryId, data) => {

    const response = await api.put(
        `/restaurants/categories/${categoryId}`,
        data
    );

    return response.data;

};

export const deleteCategory = async (categoryId) => {

    const response = await api.delete(
        `/restaurants/categories/${categoryId}`
    );

    return response.data;

};

/* ===========================
   MENU APIs
=========================== */

export const getMenuItems = async (categoryId) => {

    const response = await api.get(
        `/categories/${categoryId}/items`
    );

    return response.data;

};

export const createMenuItem = async (categoryId, data) => {

    const response = await api.post(
        `/categories/${categoryId}/items`,
        data
    );

    return response.data;

};

export const updateMenuItem = async (itemId, data) => {

    const response = await api.put(
        `/categories/items/${itemId}`,
        data
    );

    return response.data;

};

export const deleteMenuItem = async (itemId) => {

    const response = await api.delete(
        `/categories/items/${itemId}`
    );

    return response.data;

};

export const updateAvailability = async (itemId, available) => {

    const response = await api.patch(
        `/categories/items/${itemId}/availability`,
        {
            available
        }
    );

    return response.data;

};