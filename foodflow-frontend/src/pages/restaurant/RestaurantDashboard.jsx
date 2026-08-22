import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getRestaurantDashboard } from "../../services/restaurantService";

function RestaurantDashboard() {

    const navigate = useNavigate();

    const [dashboard, setDashboard] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadDashboard();

    }, []);

    const loadDashboard = async () => {

        try {

            const response = await getRestaurantDashboard();

            setDashboard(response.data);

        }

        catch (error) {

            console.error(error);

            if (error.response?.status === 404) {

                navigate("/restaurant/create");

                return;

            }

        }

        finally {

            setLoading(false);

        }

    };

    if (loading) {

        return (

            <div className="text-center py-20">

                <h1 className="text-4xl font-bold">

                    Loading Dashboard...

                </h1>

            </div>

        );

    }

    if (!dashboard) {

        return null;

    }

    return (

        <div>

            <h1 className="text-5xl font-bold">

                Restaurant Dashboard

            </h1>

            <p className="text-xl text-gray-500 mt-2">

                {dashboard.restaurantName}

            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">

                <div className="bg-white rounded-xl shadow p-6">
                    <h2>Total Orders</h2>
                    <p className="text-5xl font-bold">{dashboard.totalOrders}</p>
                </div>

                <div className="bg-white rounded-xl shadow p-6">
                    <h2>Pending Orders</h2>
                    <p className="text-5xl text-yellow-500 font-bold">{dashboard.pendingOrders}</p>
                </div>

                <div className="bg-white rounded-xl shadow p-6">
                    <h2>Accepted Orders</h2>
                    <p className="text-5xl text-blue-500 font-bold">{dashboard.acceptedOrders}</p>
                </div>

                <div className="bg-white rounded-xl shadow p-6">
                    <h2>Preparing</h2>
                    <p className="text-5xl text-orange-500 font-bold">{dashboard.preparingOrders}</p>
                </div>

                <div className="bg-white rounded-xl shadow p-6">
                    <h2>Ready</h2>
                    <p className="text-5xl text-green-500 font-bold">{dashboard.readyOrders}</p>
                </div>

                <div className="bg-white rounded-xl shadow p-6">
                    <h2>Delivered</h2>
                    <p className="text-5xl text-green-600 font-bold">{dashboard.deliveredOrders}</p>
                </div>

                <div className="bg-white rounded-xl shadow p-6">
                    <h2>Cancelled</h2>
                    <p className="text-5xl text-red-500 font-bold">{dashboard.cancelledOrders}</p>
                </div>

                <div className="bg-white rounded-xl shadow p-6">
                    <h2>Total Revenue</h2>
                    <p className="text-5xl font-bold">₹ {dashboard.totalRevenue}</p>
                </div>

                <div className="bg-white rounded-xl shadow p-6">
                    <h2>Today's Revenue</h2>
                    <p className="text-5xl font-bold">₹ {dashboard.todayRevenue}</p>
                </div>

                <div className="bg-white rounded-xl shadow p-6">
                    <h2>Categories</h2>
                    <p className="text-5xl font-bold">{dashboard.totalCategories}</p>
                </div>

                <div className="bg-white rounded-xl shadow p-6">
                    <h2>Menu Items</h2>
                    <p className="text-5xl font-bold">{dashboard.totalMenuItems}</p>
                </div>

                <div className="bg-white rounded-xl shadow p-6">
                    <h2>Available Items</h2>
                    <p className="text-5xl text-green-600 font-bold">{dashboard.availableMenuItems}</p>
                </div>

                <div className="bg-white rounded-xl shadow p-6">
                    <h2>Unavailable Items</h2>
                    <p className="text-5xl text-red-500 font-bold">{dashboard.unavailableMenuItems}</p>
                </div>

            </div>

        </div>

    );

}

export default RestaurantDashboard;