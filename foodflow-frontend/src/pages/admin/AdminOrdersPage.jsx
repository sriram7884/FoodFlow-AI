import { useEffect, useState } from "react";

import { getAllOrders } from "../../services/adminService";

function getStatusClass(status) {

    if (status === "DELIVERED") {
        return "bg-green-100 text-green-700";
    }

    if (status === "CANCELLED") {
        return "bg-red-100 text-red-700";
    }

    if (status === "OUT_FOR_DELIVERY") {
        return "bg-purple-100 text-purple-700";
    }

    if (status === "READY") {
        return "bg-emerald-100 text-emerald-700";
    }

    if (status === "PREPARING") {
        return "bg-yellow-100 text-yellow-700";
    }

    if (status === "ACCEPTED") {
        return "bg-blue-100 text-blue-700";
    }

    return "bg-orange-100 text-orange-700";
}

function AdminOrdersPage() {

    const [orders, setOrders] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadOrders();

    }, []);

    const loadOrders = async () => {

        try {

            setLoading(true);

            const response = await getAllOrders();

            setOrders(response.data || []);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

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
                        All Orders
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Monitor all FoodFlow-AI orders.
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

                                    <div className="flex items-center gap-3 flex-wrap">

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

                                    <div className="mt-5 space-y-2">

                                        <p>

                                            <span className="font-semibold">
                                                Customer:
                                            </span>{" "}

                                            {order.customerName || "N/A"}

                                        </p>

                                        <p>

                                            <span className="font-semibold">
                                                Customer Email:
                                            </span>{" "}

                                            {order.customerEmail || "N/A"}

                                        </p>

                                        <p>

                                            <span className="font-semibold">
                                                Restaurant:
                                            </span>{" "}

                                            {order.restaurantName || "N/A"}

                                        </p>

                                        <p className="text-orange-500 text-xl font-bold mt-4">

                                            ₹ {order.totalAmount}

                                        </p>

                                        {order.orderTime && (

                                            <p className="text-sm text-gray-500">

                                                Order Time:{" "}

                                                {new Date(
                                                    order.orderTime
                                                ).toLocaleString()}

                                            </p>

                                        )}

                                    </div>

                                </div>

                            </div>

                            <div className="mt-8">

                                <h3 className="text-xl font-bold mb-3">
                                    Ordered Items
                                </h3>

                                {order.items?.map(
                                    (item, index) => (

                                        <div
                                            key={index}
                                            className="flex justify-between border-b py-3"
                                        >

                                            <span>
                                                {item.itemName}
                                            </span>

                                            <span>
                                                {item.quantity} × ₹ {item.price}
                                            </span>

                                        </div>

                                    )
                                )}

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );

}

export default AdminOrdersPage;