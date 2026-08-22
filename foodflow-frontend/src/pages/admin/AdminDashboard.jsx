import { useEffect, useState } from "react";

import { getDashboard } from "../../services/adminService";

function AdminDashboard() {

    const [dashboard, setDashboard] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadDashboard();

    }, []);

    const loadDashboard = async () => {

        try {

            const data = await getDashboard();

            setDashboard(data);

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

                    Loading Dashboard...

                </h1>

            </div>

        );

    }

    if (!dashboard) {

        return (

            <div className="text-center py-20">

                <h1 className="text-4xl font-bold">

                    Unable to load dashboard

                </h1>

            </div>

        );

    }

    const cards = [

        {
            title: "Total Users",
            value: dashboard.totalUsers
        },

        {
            title: "Restaurants",
            value: dashboard.totalRestaurants
        },

        {
            title: "Pending Restaurants",
            value: dashboard.pendingRestaurants
        },

        {
            title: "Approved Restaurants",
            value: dashboard.approvedRestaurants
        },

        {
            title: "Rejected Restaurants",
            value: dashboard.rejectedRestaurants
        },

        {
            title: "Blocked Restaurants",
            value: dashboard.blockedRestaurants
        },

        {
            title: "Total Orders",
            value: dashboard.totalOrders
        },

        {
            title: "Pending Orders",
            value: dashboard.pendingOrders
        },

        {
            title: "Completed Orders",
            value: dashboard.completedOrders
        },

        {
            title: "Cancelled Orders",
            value: dashboard.cancelledOrders
        }

    ];

    return (

        <div>

            <h1 className="text-4xl font-bold mb-10">

                Admin Dashboard

            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">

                {

                    cards.map((card) => (

                        <div
                            key={card.title}
                            className="bg-white rounded-xl shadow-lg p-6"
                        >

                            <h2 className="text-gray-500">

                                {card.title}

                            </h2>

                            <p className="text-4xl font-bold mt-3 text-orange-500">

                                {card.value}

                            </p>

                        </div>

                    ))

                }

            </div>

        </div>

    );

}

export default AdminDashboard;