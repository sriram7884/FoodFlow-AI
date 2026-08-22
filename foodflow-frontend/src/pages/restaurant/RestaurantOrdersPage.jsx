import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import api from "../../services/api";

function getStatusClass(status) {

    if (status === "PENDING") {
        return "bg-orange-100 text-orange-600";
    }

    if (status === "ACCEPTED") {
        return "bg-blue-100 text-blue-600";
    }

    if (status === "PREPARING") {
        return "bg-yellow-100 text-yellow-700";
    }

    if (status === "READY") {
        return "bg-green-100 text-green-700";
    }

    if (status === "OUT_FOR_DELIVERY") {
        return "bg-purple-100 text-purple-700";
    }

    if (status === "DELIVERED") {
        return "bg-emerald-100 text-emerald-700";
    }

    if (status === "CANCELLED") {
        return "bg-red-100 text-red-700";
    }

    return "bg-gray-100 text-gray-700";
}

function RestaurantOrdersPage() {

    const [orders, setOrders] = useState([]);

    const [loading, setLoading] = useState(true);

    const [updatingOrderId, setUpdatingOrderId] = useState(null);

    useEffect(() => {

        loadOrders();

    }, []);

    const loadOrders = async () => {

        try {

            setLoading(true);

            const response = await api.get("/orders/restaurant");

            setOrders(response.data.data || []);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    };

    const updateStatus = async (orderId, status) => {

        try {

            setUpdatingOrderId(orderId);

            await api.put(`/orders/${orderId}/status`, {
                status
            });

            await loadOrders();

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Unable to update order"
            );

        } finally {

            setUpdatingOrderId(null);

        }

    };

    const renderActionButtons = (order) => {

        const isUpdating =
            updatingOrderId === order.orderId;

        if (order.status === "PENDING") {

            return (

                <>
                    <button
                        onClick={() =>
                            updateStatus(
                                order.orderId,
                                "ACCEPTED"
                            )
                        }
                        disabled={isUpdating}
                        className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white px-5 py-2 rounded-lg"
                    >
                        {isUpdating ? "Updating..." : "Accept"}
                    </button>

                    <button
                        onClick={() =>
                            updateStatus(
                                order.orderId,
                                "CANCELLED"
                            )
                        }
                        disabled={isUpdating}
                        className="bg-red-500 hover:bg-red-600 disabled:bg-gray-400 text-white px-5 py-2 rounded-lg"
                    >
                        Cancel Order
                    </button>
                </>

            );

        }

        if (order.status === "ACCEPTED") {

            return (

                <button
                    onClick={() =>
                        updateStatus(
                            order.orderId,
                            "PREPARING"
                        )
                    }
                    disabled={isUpdating}
                    className="bg-yellow-500 hover:bg-yellow-600 disabled:bg-gray-400 text-white px-5 py-2 rounded-lg"
                >
                    {isUpdating ? "Updating..." : "Start Preparing"}
                </button>

            );

        }

        if (order.status === "PREPARING") {

            return (

                <button
                    onClick={() =>
                        updateStatus(
                            order.orderId,
                            "READY"
                        )
                    }
                    disabled={isUpdating}
                    className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-5 py-2 rounded-lg"
                >
                    {isUpdating ? "Updating..." : "Mark Ready"}
                </button>

            );

        }

        if (order.status === "READY") {

            return (

                <div className="bg-green-100 text-green-700 px-5 py-3 rounded-lg font-semibold text-center">

                    Waiting for Delivery Partner

                </div>

            );

        }

        if (order.status === "OUT_FOR_DELIVERY") {

            return (

                <div className="bg-purple-100 text-purple-700 px-5 py-3 rounded-lg font-semibold text-center">

                    Out for Delivery

                </div>

            );

        }

        if (order.status === "DELIVERED") {

            return (

                <div className="bg-emerald-100 text-emerald-700 px-5 py-3 rounded-lg font-semibold text-center">

                    Order Delivered

                </div>

            );

        }

        if (order.status === "CANCELLED") {

            return (

                <div className="bg-red-100 text-red-700 px-5 py-3 rounded-lg font-semibold text-center">

                    Order Cancelled

                </div>

            );

        }

        return null;

    };

    if (loading) {

        return (

            <div className="text-center py-20">

                <h1 className="text-4xl font-bold">
                    Loading Orders...
                </h1>

            </div>

        );

    }

    return (

        <div>

            <div className="flex justify-between items-center mb-8">

                <div>

                    <h1 className="text-4xl font-bold">
                        Restaurant Orders
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Manage incoming orders and preparation status.
                    </p>

                </div>

                <button
                    onClick={loadOrders}
                    className="bg-slate-700 hover:bg-slate-800 text-white px-5 py-3 rounded-lg"
                >
                    Refresh
                </button>

            </div>

            {orders.length === 0 ? (

                <div className="bg-white rounded-xl shadow-lg p-10 text-center">

                    <h2 className="text-2xl font-semibold">
                        No Orders Available
                    </h2>

                    <p className="text-gray-500 mt-2">
                        New customer orders will appear here.
                    </p>

                </div>

            ) : (

                <div className="space-y-6">

                    {orders.map((order) => (

                        <div
                            key={order.orderId}
                            className="bg-white rounded-xl shadow-lg p-6"
                        >

                            <div className="flex flex-col lg:flex-row justify-between gap-8">

                                <div className="flex-1">

                                    <div className="flex flex-wrap items-center gap-3">

                                        <h2 className="text-2xl font-bold">
                                            Order #{order.orderId}
                                        </h2>

                                        <span
                                            className={`px-4 py-2 rounded-full font-semibold ${getStatusClass(order.status)}`}
                                        >
                                            {order.status.replaceAll(
                                                "_",
                                                " "
                                            )}
                                        </span>

                                    </div>

                                    <p className="text-gray-500 mt-4">
                                        Restaurant : {order.restaurantName}
                                    </p>

                                    <p className="text-orange-500 text-xl font-bold mt-3">
                                        ₹ {order.totalAmount}
                                    </p>

                                </div>

                                <div className="flex flex-col gap-3 lg:min-w-56">

                                    <Link
                                        to={`/restaurant/orders/${order.orderId}`}
                                        className="bg-slate-700 hover:bg-slate-800 text-white px-5 py-2 rounded-lg text-center"
                                    >
                                        View Details
                                    </Link>

                                    {renderActionButtons(order)}

                                </div>

                            </div>

                            <div className="mt-8">

                                <h3 className="text-xl font-bold mb-3">
                                    Ordered Items
                                </h3>

                                {order.items?.map((item, index) => (

                                    <div
                                        key={index}
                                        className="flex justify-between border-b py-3"
                                    >

                                        <span>
                                            {item.name || item.itemName}
                                        </span>

                                        <span>
                                            {item.quantity} × ₹ {item.price}
                                        </span>

                                    </div>

                                ))}

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );

}

export default RestaurantOrdersPage;