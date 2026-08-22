import { useEffect, useState } from "react";

import { getMyDeliveries } from "../../services/deliveryService";

function DeliveryDashboard() {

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

    const totalDeliveries = deliveries.length;

    const activeDeliveries = deliveries.filter(
        delivery =>
            delivery.deliveryStatus === "ACCEPTED" ||
            delivery.deliveryStatus === "PICKED_UP"
    ).length;

    const completedDeliveries = deliveries.filter(
        delivery =>
            delivery.deliveryStatus === "DELIVERED"
    ).length;

    const outForDelivery = deliveries.filter(
        delivery =>
            delivery.orderStatus === "OUT_FOR_DELIVERY"
    ).length;

    if (loading) {

        return (

            <div className="text-center py-20">

                <h1 className="text-4xl font-bold">
                    Loading Dashboard...
                </h1>

            </div>

        );

    }

    return (

        <div>

            <div className="mb-10">

                <h1 className="text-4xl font-bold">
                    Delivery Dashboard
                </h1>

                <p className="text-gray-500 mt-2">
                    Manage your deliveries and track your progress.
                </p>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

                <div className="bg-white rounded-xl shadow-lg p-6">

                    <h2 className="text-gray-500">
                        Total Deliveries
                    </h2>

                    <p className="text-4xl font-bold mt-3">
                        {totalDeliveries}
                    </p>

                </div>

                <div className="bg-white rounded-xl shadow-lg p-6">

                    <h2 className="text-gray-500">
                        Active Deliveries
                    </h2>

                    <p className="text-4xl font-bold mt-3 text-orange-500">
                        {activeDeliveries}
                    </p>

                </div>

                <div className="bg-white rounded-xl shadow-lg p-6">

                    <h2 className="text-gray-500">
                        Out For Delivery
                    </h2>

                    <p className="text-4xl font-bold mt-3 text-blue-600">
                        {outForDelivery}
                    </p>

                </div>

                <div className="bg-white rounded-xl shadow-lg p-6">

                    <h2 className="text-gray-500">
                        Completed Deliveries
                    </h2>

                    <p className="text-4xl font-bold mt-3 text-green-600">
                        {completedDeliveries}
                    </p>

                </div>

            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 mt-10">

                <h2 className="text-2xl font-bold mb-6">
                    Recent Deliveries
                </h2>

                {deliveries.length === 0 ? (

                    <div className="text-center py-10">

                        <h3 className="text-2xl font-semibold">
                            No Deliveries Yet
                        </h3>

                        <p className="text-gray-500 mt-2">
                            Accepted deliveries will appear here.
                        </p>

                    </div>

                ) : (

                    <div className="space-y-4">

                        {deliveries.slice(0, 5).map((delivery) => (

                            <div
                                key={delivery.orderId}
                                className="border rounded-lg p-5"
                            >

                                <div className="flex justify-between items-center">

                                    <div>

                                        <h3 className="text-xl font-bold">
                                            Order #{delivery.orderId}
                                        </h3>

                                        <p className="text-gray-500">
                                            {delivery.restaurantName}
                                        </p>

                                        <p className="text-gray-500">
                                            {delivery.customerName}
                                        </p>

                                    </div>

                                    <div className="text-right">

                                        <p className="text-orange-500 font-bold text-lg">
                                            ₹ {delivery.totalAmount}
                                        </p>

                                        <span className="text-sm font-semibold">
                                            {delivery.deliveryStatus}
                                        </span>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>

    );

}

export default DeliveryDashboard;