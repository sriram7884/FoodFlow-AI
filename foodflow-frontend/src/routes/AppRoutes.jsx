import { Routes, Route, Navigate } from "react-router-dom";

import CustomerLayout from "../layouts/CustomerLayout";
import RestaurantLayout from "../layouts/RestaurantLayout";
import AdminLayout from "../layouts/AdminLayout";
import DeliveryLayout from "../layouts/DeliveryLayout";
import CheckoutPage from "../pages/customer/CheckoutPage";

import HomePage from "../pages/customer/HomePage";
import RestaurantDetailsPage from "../pages/customer/RestaurantDetailsPage";
import CartPage from "../pages/customer/CartPage";
import OrdersPage from "../pages/customer/OrdersPage";
import OrderDetailsPage from "../pages/customer/OrderDetailsPage";

import RestaurantDashboard from "../pages/restaurant/RestaurantDashboard";
import CategoriesPage from "../pages/restaurant/CategoriesPage";
import AddCategoryPage from "../pages/restaurant/AddCategoryPage";
import MenuItemsPage from "../pages/restaurant/MenuItemsPage";
import AddMenuItemPage from "../pages/restaurant/AddMenuItemPage";
import RestaurantOrdersPage from "../pages/restaurant/RestaurantOrdersPage";
import RestaurantOrderDetailsPage from "../pages/restaurant/RestaurantOrderDetailsPage";
import RestaurantProfilePage from "../pages/restaurant/RestaurantProfilePage";
import CreateRestaurantPage from "../pages/restaurant/CreateRestaurantPage";

import AdminDashboard from "../pages/admin/AdminDashboard";
import PendingRestaurantsPage from "../pages/admin/PendingRestaurantsPage";
import ApprovedRestaurantsPage from "../pages/admin/ApprovedRestaurantsPage";
import UsersPage from "../pages/admin/UsersPage";
import AdminOrdersPage from "../pages/admin/AdminOrdersPage";

import DeliveryDashboard from "../pages/delivery/DeliveryDashboard";
import AvailableDeliveriesPage from "../pages/delivery/AvailableDeliveriesPage";
import MyDeliveriesPage from "../pages/delivery/MyDeliveriesPage";
import DeliveryOrderDetailsPage from "../pages/delivery/DeliveryOrderDetailsPage";
import DeliveryProfilePage from "../pages/delivery/DeliveryProfilePage";

import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";

import ProtectedRoute from "./ProtectedRoute";

import NotificationsPage from "../pages/common/NotificationsPage";

import { useAuth } from "../context/AuthContext";

function HomeRoute() {

    const {
        user,
        isAuthenticated,
        loading
    } = useAuth();

    if (loading) {

        return (

            <div className="min-h-screen flex items-center justify-center">

                <h1 className="text-2xl font-bold">
                    Loading...
                </h1>

            </div>

        );

    }

    if (!isAuthenticated) {

        return <HomePage />;

    }

    if (user.role === "CUSTOMER") {

        return <HomePage />;

    }

    if (user.role === "RESTAURANT_OWNER") {

        return (
            <Navigate
                to="/restaurant/dashboard"
                replace
            />
        );

    }

    if (user.role === "DELIVERY_BOY") {

        return (
            <Navigate
                to="/delivery/dashboard"
                replace
            />
        );

    }

    if (user.role === "ADMIN") {

        return (
            <Navigate
                to="/admin/dashboard"
                replace
            />
        );

    }

    return <Navigate to="/login" replace />;

}

function AppRoutes() {

    return (

        <Routes>

            {/* ================= CUSTOMER ================= */}

            <Route element={<CustomerLayout />}>

                <Route
                    path="/"
                    element={<HomeRoute />}
                />

                <Route
                    path="/restaurants/:id"
                    element={
                        <ProtectedRoute
                            allowedRoles={[
                                "CUSTOMER"
                            ]}
                        >
                            <RestaurantDetailsPage />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/cart"
                    element={
                        <ProtectedRoute
                            allowedRoles={[
                                "CUSTOMER"
                            ]}
                        >
                            <CartPage />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/orders"
                    element={
                        <ProtectedRoute
                            allowedRoles={[
                                "CUSTOMER"
                            ]}
                        >
                            <OrdersPage />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/orders/:id"
                    element={
                        <ProtectedRoute
                            allowedRoles={[
                                "CUSTOMER"
                            ]}
                        >
                            <OrderDetailsPage />
                        </ProtectedRoute>
                    }
                />

                <Route
    path="/checkout"
    element={
        <ProtectedRoute
            allowedRoles={[
                "CUSTOMER"
            ]}
        >
            <CheckoutPage />
        </ProtectedRoute>
    }
/>

            </Route>

            <Route
    path="/notifications"
    element={
        <ProtectedRoute>
            <NotificationsPage />
        </ProtectedRoute>
    }
/>

            {/* ================= AUTH ================= */}

            <Route
                path="/login"
                element={<LoginPage />}
            />

            <Route
                path="/register"
                element={<RegisterPage />}
            />

            {/* ================= RESTAURANT ================= */}

            <Route
                path="/restaurant/create"
                element={
                    <ProtectedRoute
                        allowedRoles={[
                            "RESTAURANT_OWNER"
                        ]}
                    >
                        <CreateRestaurantPage />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/restaurant"
                element={
                    <ProtectedRoute
                        allowedRoles={[
                            "RESTAURANT_OWNER"
                        ]}
                    >
                        <RestaurantLayout />
                    </ProtectedRoute>
                }
            >

                <Route
                    path="dashboard"
                    element={<RestaurantDashboard />}
                />

                <Route
                    path="categories"
                    element={<CategoriesPage />}
                />

                <Route
                    path="categories/add"
                    element={<AddCategoryPage />}
                />

                <Route
                    path="menu"
                    element={<MenuItemsPage />}
                />

                <Route
                    path="menu/add"
                    element={<AddMenuItemPage />}
                />

                <Route
                    path="orders"
                    element={<RestaurantOrdersPage />}
                />

                <Route
                    path="orders/:id"
                    element={<RestaurantOrderDetailsPage />}
                />

                <Route
                    path="profile"
                    element={<RestaurantProfilePage />}
                />

            </Route>

            {/* ================= ADMIN ================= */}

            <Route
                path="/admin"
                element={
                    <ProtectedRoute
                        allowedRoles={[
                            "ADMIN"
                        ]}
                    >
                        <AdminLayout />
                    </ProtectedRoute>
                }
            >

                <Route
                    path="dashboard"
                    element={<AdminDashboard />}
                />

                <Route
                    path="restaurants/pending"
                    element={<PendingRestaurantsPage />}
                />

                <Route
                    path="restaurants"
                    element={<ApprovedRestaurantsPage />}
                />

                <Route
                    path="users"
                    element={<UsersPage />}
                />

                <Route
                    path="orders"
                    element={<AdminOrdersPage />}
                />

            </Route>

            {/* ================= DELIVERY ================= */}

            <Route
                path="/delivery"
                element={
                    <ProtectedRoute
                        allowedRoles={[
                            "DELIVERY_BOY"
                        ]}
                    >
                        <DeliveryLayout />
                    </ProtectedRoute>
                }
            >

                <Route
                    path="dashboard"
                    element={<DeliveryDashboard />}
                />

                <Route
                    path="available"
                    element={<AvailableDeliveriesPage />}
                />

                <Route
                    path="orders"
                    element={<MyDeliveriesPage />}
                />

                <Route
                    path="orders/:id"
                    element={<DeliveryOrderDetailsPage />}
                />

                <Route
                    path="profile"
                    element={<DeliveryProfilePage />}
                />

            </Route>

        </Routes>

    );

}

export default AppRoutes;