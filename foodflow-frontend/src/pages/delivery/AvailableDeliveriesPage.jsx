import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    getAvailableDeliveries,
    acceptDelivery
} from "../../services/deliveryService";

function AvailableDeliveriesPage() {

    const navigate = useNavigate();

    const [deliveries, setDeliveries] = useState([]);

    const [loading, setLoading] = useState(true);

    const [acceptingId, setAcceptingId] = useState(null);

    useEffect(() => {

        loadDeliveries();

    }, []);

    const loadDeliveries = async () => {

        try {

            setLoading(true);

            const response = await getAvailableDeliveries();

            setDeliveries(response.data);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    };

    const handleAccept = async (orderId) => {

        try {

            setAcceptingId(orderId);

            await acceptDelivery(orderId);

            alert("Delivery accepted successfully");

            navigate(`/delivery/orders/${orderId}`);

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Unable to accept delivery"
            );

            loadDeliveries();

        } finally {

            setAcceptingId(null);

        }

    };

    if (loading) {

        return (

            <div className="text-center py-20">

                <h1 className="text-4xl font-bold">
                    Loading Available Deliveries...
                </h1>

            </div>

        );

    }

    return (

        <div>

            <div className="flex justify-between items-center mb-10">

                <div>

                    <h1 className="text-4xl font-bold">
                        Available Deliveries
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Orders that are ready for delivery.
                    </p>

                </div>

                <button
                    onClick={loadDeliveries}
                    className="bg-slate-700 hover:bg-slate-800 text-white px-5 py-3 rounded-lg"
                >
                    Refresh
                </button>

            </div>

            {deliveries.length === 0 ? (

                <div className="bg-white rounded-xl shadow-lg p-12 text-center">

                    <h2 className="text-3xl font-bold">
                        No Deliveries Available
                    </h2>

                    <p className="text-gray-500 mt-3">
                        New delivery orders will appear here when restaurants mark them as ready.
                    </p>

                </div>

            ) : (

                <div className="space-y-6">

                    {deliveries.map((delivery) => (

                        <div
                            key={delivery.orderId}
                            className="bg-white rounded-xl shadow-lg p-6"
                        >

                            <div className="flex justify-between items-start gap-8">

                                <div className="flex-1">

                                    <div className="flex items-center gap-3">

                                        <h2 className="text-2xl font-bold">
                                            Order #{delivery.orderId}
                                        </h2>

                                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                                            READY
                                        </span>

                                    </div>

                                    <div className="mt-5 space-y-2">

                                        <p>

                                            <span className="font-semibold">
                                                Restaurant:
                                            </span>

                                            {" "}

                                            {delivery.restaurantName}

                                        </p>

                                        <p>

                                            <span className="font-semibold">
                                                Pickup Address:
                                            </span>

                                            {" "}

                                            {delivery.restaurantAddress}

                                        </p>

                                        <p>

                                            <span className="font-semibold">
                                                Customer:
                                            </span>

                                            {" "}

                                            {delivery.customerName}

                                        </p>

                                        <p>

                                            <span className="font-semibold">
                                                Customer Email:
                                            </span>

                                            {" "}

                                            {delivery.customerEmail}

                                        </p>

                                        <p className="text-xl font-bold text-orange-500 mt-4">

                                            ₹ {delivery.totalAmount}

                                        </p>

                                    </div>

                                </div>

                                <div className="flex flex-col gap-3 min-w-44">

                                    <button
                                        onClick={() =>
                                            handleAccept(delivery.orderId)
                                        }
                                        disabled={
                                            acceptingId === delivery.orderId
                                        }
                                        className="bg-orange-500 hover:bg-orange-600 disabled:bg-gray-400 text-white px-6 py-3 rounded-lg font-semibold"
                                    >

                                        {acceptingId === delivery.orderId
                                            ? "Accepting..."
                                            : "Accept Delivery"}

                                    </button>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );

}

export default AvailableDeliveriesPage;