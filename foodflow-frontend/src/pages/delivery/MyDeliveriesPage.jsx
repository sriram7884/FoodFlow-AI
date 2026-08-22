import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getMyDeliveries } from "../../services/deliveryService";

function MyDeliveriesPage() {

    const [deliveries, setDeliveries] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadDeliveries();

    }, []);

    const loadDeliveries = async () => {

        try {

            setLoading(true);

            const response = await getMyDeliveries();

            setDeliveries(response.data);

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
                    Loading My Deliveries...
                </h1>

            </div>

        );

    }

    return (

        <div>

            <div className="flex justify-between items-center mb-10">

                <div>

                    <h1 className="text-4xl font-bold">
                        My Deliveries
                    </h1>

                    <p className="text-gray-500 mt-2">
                        View and manage your assigned deliveries.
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
                        No Deliveries Yet
                    </h2>

                    <p className="text-gray-500 mt-3">
                        Deliveries you accept will appear here.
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

                                        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                                            {delivery.deliveryStatus}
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

                                <div className="flex flex-col gap-3">

                                    <Link
                                        to={`/delivery/orders/${delivery.orderId}`}
                                        className="bg-slate-700 hover:bg-slate-800 text-white px-6 py-3 rounded-lg text-center"
                                    >
                                        View Details
                                    </Link>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );

}

export default MyDeliveriesPage;