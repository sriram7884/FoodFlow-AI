import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getOrders } from "../../services/orderService";

function getStatusClass(status) {

    if (status === "DELIVERED") {
        return "bg-green-100 text-green-700";
    }

    if (status === "CANCELLED") {
        return "bg-red-100 text-red-700";
    }

    if (status === "OUT_FOR_DELIVERY") {
        return "bg-blue-100 text-blue-700";
    }

    if (status === "READY") {
        return "bg-purple-100 text-purple-700";
    }

    return "bg-orange-100 text-orange-700";

}

function OrdersPage() {

    const [orders, setOrders] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadOrders();

    }, []);

    const loadOrders = async () => {

        try {

            setLoading(true);

            const response = await getOrders();

            setOrders(response.data);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    };

    if (loading) {

        return (

            <div className="py-20 text-center">

                <h1 className="text-4xl font-bold">
                    Loading Orders...
                </h1>

            </div>

        );

    }

    if (orders.length === 0) {

        return (

            <div className="py-20 text-center">

                <h1 className="text-4xl font-bold">
                    No Orders Found
                </h1>

                <p className="text-gray-500 mt-4">
                    Place your first order from FoodFlow-AI.
                </p>

                <Link
                    to="/"
                    className="inline-block mt-6 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg"
                >
                    Browse Restaurants
                </Link>

            </div>

        );

    }

    return (

        <div className="max-w-6xl mx-auto py-10 px-6">

            <div className="flex justify-between items-center mb-10">

                <div>

                    <h1 className="text-5xl font-bold">
                        My Orders
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Track all your FoodFlow-AI orders.
                    </p>

                </div>

                <button
                    onClick={loadOrders}
                    className="bg-slate-700 hover:bg-slate-800 text-white px-5 py-3 rounded-lg"
                >
                    Refresh
                </button>

            </div>

            <div className="space-y-6">

                {orders.map((order) => (

                    <div
                        key={order.orderId}
                        className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition"
                    >

                        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-6">

                            <div>

                                <h2 className="text-2xl font-bold">
                                    {order.restaurantName}
                                </h2>

                                <p className="text-gray-500 mt-2">
                                    Order ID : #{order.orderId}
                                </p>

                                <p className="text-orange-500 font-semibold mt-2">
                                    ₹ {order.totalAmount}
                                </p>

                            </div>

                            <div className="flex flex-col md:items-end gap-3">

                                <span
                                    className={`px-4 py-2 rounded-full font-semibold ${getStatusClass(order.status)}`}
                                >
                                    {order.status.replaceAll("_", " ")}
                                </span>

                                <Link
                                    to={`/orders/${order.orderId}`}
                                    className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg transition text-center"
                                >
                                    Track Order
                                </Link>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

        </div>

    );

}

export default OrdersPage;