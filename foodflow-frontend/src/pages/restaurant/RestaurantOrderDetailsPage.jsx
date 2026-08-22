import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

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

function RestaurantOrderDetailsPage() {

    const { id } = useParams();

    const [order, setOrder] = useState(null);

    const [loading, setLoading] = useState(true);

    const [updating, setUpdating] = useState(false);

    useEffect(() => {

        loadOrder();

    }, [id]);

    const loadOrder = async () => {

        try {

            setLoading(true);

            const response =
                await api.get("/orders/restaurant");

            const orders = response.data.data || [];

            const foundOrder = orders.find(
                item =>
                    String(item.orderId) === String(id)
            );

            setOrder(foundOrder || null);

        } catch (error) {

            console.error(
                "Failed to load restaurant order",
                error
            );

            setOrder(null);

        } finally {

            setLoading(false);

        }

    };

    const updateStatus = async (status) => {

        try {

            setUpdating(true);

            await api.put(
                `/orders/${id}/status`,
                {
                    status
                }
            );

            await loadOrder();

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Unable to update order"
            );

        } finally {

            setUpdating(false);

        }

    };

    const renderActions = () => {

        if (order.status === "PENDING") {

            return (

                <div className="flex flex-wrap gap-4">

                    <button
                        onClick={() =>
                            updateStatus("ACCEPTED")
                        }
                        disabled={updating}
                        className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white px-6 py-3 rounded-lg font-semibold"
                    >
                        {updating
                            ? "Updating..."
                            : "Accept Order"}
                    </button>

                    <button
                        onClick={() =>
                            updateStatus("CANCELLED")
                        }
                        disabled={updating}
                        className="bg-red-500 hover:bg-red-600 disabled:bg-gray-400 text-white px-6 py-3 rounded-lg font-semibold"
                    >
                        Cancel Order
                    </button>

                </div>

            );

        }

        if (order.status === "ACCEPTED") {

            return (

                <button
                    onClick={() =>
                        updateStatus("PREPARING")
                    }
                    disabled={updating}
                    className="bg-yellow-500 hover:bg-yellow-600 disabled:bg-gray-400 text-white px-6 py-3 rounded-lg font-semibold"
                >
                    {updating
                        ? "Updating..."
                        : "Start Preparing"}
                </button>

            );

        }

        if (order.status === "PREPARING") {

            return (

                <button
                    onClick={() =>
                        updateStatus("READY")
                    }
                    disabled={updating}
                    className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-6 py-3 rounded-lg font-semibold"
                >
                    {updating
                        ? "Updating..."
                        : "Mark Order Ready"}
                </button>

            );

        }

        if (order.status === "READY") {

            return (

                <div className="bg-green-100 text-green-700 px-6 py-3 rounded-lg font-semibold">
                    Waiting for Delivery Partner
                </div>

            );

        }

        if (order.status === "OUT_FOR_DELIVERY") {

            return (

                <div className="bg-purple-100 text-purple-700 px-6 py-3 rounded-lg font-semibold">
                    Delivery Partner Has The Order
                </div>

            );

        }

        if (order.status === "DELIVERED") {

            return (

                <div className="bg-emerald-100 text-emerald-700 px-6 py-3 rounded-lg font-semibold">
                    Order Delivered Successfully
                </div>

            );

        }

        if (order.status === "CANCELLED") {

            return (

                <div className="bg-red-100 text-red-700 px-6 py-3 rounded-lg font-semibold">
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
                    Loading Order...
                </h1>

            </div>

        );

    }

    if (!order) {

        return (

            <div className="text-center py-20">

                <h1 className="text-4xl font-bold">
                    Order Not Found
                </h1>

                <Link
                    to="/restaurant/orders"
                    className="inline-block mt-6 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg"
                >
                    Back to Orders
                </Link>

            </div>

        );

    }

    return (

        <div className="max-w-6xl mx-auto">

            <div className="flex justify-between items-center mb-8">

                <div>

                    <h1 className="text-4xl font-bold">
                        Order Details
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Order #{order.orderId}
                    </p>

                </div>

                <Link
                    to="/restaurant/orders"
                    className="bg-slate-700 hover:bg-slate-800 text-white px-5 py-3 rounded-lg"
                >
                    Back to Orders
                </Link>

            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">

                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6">

                    <div>

                        <h2 className="text-3xl font-bold">
                            {order.restaurantName}
                        </h2>

                        <p className="text-gray-500 mt-2">
                            Order ID : {order.orderId}
                        </p>

                        <p className="text-orange-500 text-xl font-bold mt-3">
                            ₹ {order.totalAmount}
                        </p>

                    </div>

                    <span
                        className={`px-5 py-2 rounded-full font-semibold ${getStatusClass(order.status)}`}
                    >
                        {order.status.replaceAll(
                            "_",
                            " "
                        )}
                    </span>

                </div>

                <div className="mt-10">

                    <h3 className="text-2xl font-bold mb-5">
                        Ordered Items
                    </h3>

                    {order.items?.map((item, index) => (

                        <div
                            key={index}
                            className="flex justify-between border-b py-4"
                        >

                            <div>

                                <h4 className="font-semibold text-lg">
                                    {item.name || item.itemName}
                                </h4>

                                <p className="text-gray-500">
                                    Quantity : {item.quantity}
                                </p>

                            </div>

                            <div className="font-bold text-orange-500">
                                ₹ {item.price}
                            </div>

                        </div>

                    ))}

                </div>

                <div className="mt-10 pt-8 border-t">

                    <h3 className="text-2xl font-bold mb-5">
                        Order Workflow
                    </h3>

                    <div className="flex flex-wrap items-center gap-3">

                        {[
                            "PENDING",
                            "ACCEPTED",
                            "PREPARING",
                            "READY",
                            "OUT_FOR_DELIVERY",
                            "DELIVERED"
                        ].map((status, index) => (

                            <div
                                key={status}
                                className="flex items-center gap-3"
                            >

                                <span
                                    className={`px-3 py-2 rounded-full text-sm font-semibold ${
                                        order.status === status
                                            ? "bg-orange-500 text-white"
                                            : "bg-gray-100 text-gray-500"
                                    }`}
                                >
                                    {status.replaceAll(
                                        "_",
                                        " "
                                    )}
                                </span>

                                {index < 5 && (

                                    <span className="text-gray-400">
                                        →
                                    </span>

                                )}

                            </div>

                        ))}

                    </div>

                </div>

                <div className="mt-10 flex flex-wrap gap-4">

                    {renderActions()}

                </div>

            </div>

        </div>

    );

}

export default RestaurantOrderDetailsPage;