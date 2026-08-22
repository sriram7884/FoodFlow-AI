import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import {
    getMyDeliveries,
    pickupDelivery,
    deliverOrder
} from "../../services/deliveryService";

function DeliveryOrderDetailsPage() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [delivery, setDelivery] = useState(null);

    const [loading, setLoading] = useState(true);

    const [actionLoading, setActionLoading] = useState(false);

    useEffect(() => {

        loadDelivery();

    }, [id]);

    const loadDelivery = async () => {

        try {

            setLoading(true);

            const response = await getMyDeliveries();

            let deliveries = [];

            if (Array.isArray(response)) {

                deliveries = response;

            } else if (Array.isArray(response?.data)) {

                deliveries = response.data;

            } else if (Array.isArray(response?.data?.data)) {

                deliveries = response.data.data;

            }

            const foundDelivery = deliveries.find(
                item =>
                    String(item.orderId) === String(id)
            );

            setDelivery(foundDelivery || null);

        } catch (error) {

            console.error(
                "Failed to load delivery details",
                error
            );

            setDelivery(null);

        } finally {

            setLoading(false);

        }

    };

    const handlePickup = async () => {

        try {

            setActionLoading(true);

            await pickupDelivery(id);

            alert("Order picked up successfully");

            await loadDelivery();

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Unable to pick up order"
            );

        } finally {

            setActionLoading(false);

        }

    };

    const handleDeliver = async () => {

        try {

            setActionLoading(true);

            await deliverOrder(id);

            alert("Order delivered successfully");

            await loadDelivery();

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Unable to deliver order"
            );

        } finally {

            setActionLoading(false);

        }

    };

    if (loading) {

        return (

            <div className="text-center py-20">

                <h1 className="text-4xl font-bold">
                    Loading Delivery...
                </h1>

            </div>

        );

    }

    if (!delivery) {

        return (

            <div className="text-center py-20">

                <h1 className="text-4xl font-bold">
                    Delivery Not Found
                </h1>

                <button
                    onClick={() =>
                        navigate("/delivery/orders")
                    }
                    className="mt-6 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg"
                >
                    Back to My Deliveries
                </button>

            </div>

        );

    }

    return (

        <div className="max-w-5xl mx-auto">

            <div className="flex justify-between items-center mb-8">

                <div>

                    <h1 className="text-4xl font-bold">
                        Delivery Details
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Order #{delivery.orderId}
                    </p>

                </div>

                <span className="bg-blue-100 text-blue-700 px-5 py-2 rounded-full font-bold">
                    {delivery.deliveryStatus}
                </span>

            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    <div>

                        <h2 className="text-2xl font-bold mb-5">
                            Restaurant
                        </h2>

                        <div className="space-y-3">

                            <p>

                                <span className="font-semibold">
                                    Name:
                                </span>{" "}

                                {delivery.restaurantName}

                            </p>

                            <p>

                                <span className="font-semibold">
                                    Pickup Address:
                                </span>{" "}

                                {delivery.restaurantAddress}

                            </p>

                        </div>

                    </div>

                    <div>

                        <h2 className="text-2xl font-bold mb-5">
                            Customer
                        </h2>

                        <div className="space-y-3">

                            <p>

                                <span className="font-semibold">
                                    Name:
                                </span>{" "}

                                {delivery.customerName}

                            </p>

                            <p>

                                <span className="font-semibold">
                                    Email:
                                </span>{" "}

                                {delivery.customerEmail}

                            </p>

                        </div>

                    </div>

                </div>

                <div className="border-t mt-8 pt-8">

                    <h2 className="text-2xl font-bold mb-5">
                        Order Information
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                        <div className="bg-gray-50 rounded-lg p-5">

                            <p className="text-gray-500">
                                Order Status
                            </p>

                            <p className="font-bold text-lg mt-2">
                                {delivery.orderStatus}
                            </p>

                        </div>

                        <div className="bg-gray-50 rounded-lg p-5">

                            <p className="text-gray-500">
                                Delivery Status
                            </p>

                            <p className="font-bold text-lg mt-2 text-orange-500">
                                {delivery.deliveryStatus}
                            </p>

                        </div>

                        <div className="bg-gray-50 rounded-lg p-5">

                            <p className="text-gray-500">
                                Total Amount
                            </p>

                            <p className="font-bold text-lg mt-2 text-green-600">
                                ₹ {delivery.totalAmount}
                            </p>

                        </div>

                    </div>

                </div>

                <div className="border-t mt-8 pt-8">

                    <h2 className="text-2xl font-bold mb-5">
                        Delivery Timeline
                    </h2>

                    <div className="space-y-4">

                        <div className="flex justify-between border-b pb-3">

                            <span>
                                Order Time
                            </span>

                            <span className="font-semibold">
                                {delivery.orderTime
                                    ? new Date(
                                        delivery.orderTime
                                    ).toLocaleString()
                                    : "-"}
                            </span>

                        </div>

                        <div className="flex justify-between border-b pb-3">

                            <span>
                                Assigned At
                            </span>

                            <span className="font-semibold">
                                {delivery.assignedAt
                                    ? new Date(
                                        delivery.assignedAt
                                    ).toLocaleString()
                                    : "-"}
                            </span>

                        </div>

                        <div className="flex justify-between border-b pb-3">

                            <span>
                                Picked Up At
                            </span>

                            <span className="font-semibold">
                                {delivery.pickedUpAt
                                    ? new Date(
                                        delivery.pickedUpAt
                                    ).toLocaleString()
                                    : "-"}
                            </span>

                        </div>

                        <div className="flex justify-between">

                            <span>
                                Delivered At
                            </span>

                            <span className="font-semibold">
                                {delivery.deliveredAt
                                    ? new Date(
                                        delivery.deliveredAt
                                    ).toLocaleString()
                                    : "-"}
                            </span>

                        </div>

                    </div>

                </div>

                <div className="flex gap-4 mt-10">

                    {delivery.deliveryStatus === "ACCEPTED" && (

                        <button
                            onClick={handlePickup}
                            disabled={actionLoading}
                            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-8 py-3 rounded-lg font-semibold"
                        >
                            {actionLoading
                                ? "Processing..."
                                : "Pick Up Order"}
                        </button>

                    )}

                    {delivery.deliveryStatus === "PICKED_UP" && (

                        <button
                            onClick={handleDeliver}
                            disabled={actionLoading}
                            className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-8 py-3 rounded-lg font-semibold"
                        >
                            {actionLoading
                                ? "Processing..."
                                : "Mark Delivered"}
                        </button>

                    )}

                    {delivery.deliveryStatus === "DELIVERED" && (

                        <div className="bg-green-100 text-green-700 px-6 py-3 rounded-lg font-semibold">

                            Delivery Completed Successfully

                        </div>

                    )}

                    <button
                        onClick={() =>
                            navigate("/delivery/orders")
                        }
                        className="bg-slate-700 hover:bg-slate-800 text-white px-8 py-3 rounded-lg font-semibold"
                    >
                        Back
                    </button>

                </div>

            </div>

        </div>

    );

}

export default DeliveryOrderDetailsPage;