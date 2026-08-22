import { useEffect, useState } from "react";

import PendingRestaurantCard from "../../components/admin/PendingRestaurantCard";

import {
    getPendingRestaurants,
    approveRestaurant,
    rejectRestaurant,
    blockRestaurant,
    unblockRestaurant
} from "../../services/adminService";

function PendingRestaurantsPage() {

    const [restaurants, setRestaurants] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadRestaurants();

    }, []);

    const loadRestaurants = async () => {

        try {

            const data = await getPendingRestaurants();

            setRestaurants(data);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    };

    const handleApprove = async (id) => {

        try {

            await approveRestaurant(id);

            alert("Restaurant Approved Successfully");

            loadRestaurants();

        } catch (error) {

            console.error(error);

            alert("Unable to approve restaurant");

        }

    };

    const handleReject = async (id) => {

        try {

            await rejectRestaurant(id);

            alert("Restaurant Rejected Successfully");

            loadRestaurants();

        } catch (error) {

            console.error(error);

            alert("Unable to reject restaurant");

        }

    };

    const handleBlock = async (id) => {

        try {

            await blockRestaurant(id);

            alert("Restaurant Blocked Successfully");

            loadRestaurants();

        } catch (error) {

            console.error(error);

            alert("Unable to block restaurant");

        }

    };

    const handleUnblock = async (id) => {

        try {

            await unblockRestaurant(id);

            alert("Restaurant Unblocked Successfully");

            loadRestaurants();

        } catch (error) {

            console.error(error);

            alert("Unable to unblock restaurant");

        }

    };

    if (loading) {

        return (

            <div className="text-center py-20">

                <h1 className="text-4xl font-bold">

                    Loading Restaurants...

                </h1>

            </div>

        );

    }

    return (

        <div>

            <h1 className="text-4xl font-bold mb-8">

                Pending Restaurants

            </h1>

            {

                restaurants.length === 0 ? (

                    <div className="bg-white rounded-xl shadow-lg p-12 text-center">

                        <h2 className="text-2xl font-semibold">

                            No Pending Restaurants

                        </h2>

                    </div>

                ) : (

                    <div className="space-y-6">

                        {

                            restaurants.map((restaurant) => (

                                <PendingRestaurantCard
                                    key={restaurant.id}
                                    restaurant={restaurant}
                                    onApprove={handleApprove}
                                    onReject={handleReject}
                                    onBlock={handleBlock}
                                    onUnblock={handleUnblock}
                                />

                            ))

                        }

                    </div>

                )

            }

        </div>

    );

}

export default PendingRestaurantsPage;