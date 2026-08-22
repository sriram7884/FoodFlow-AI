import { useEffect, useState } from "react";

import {
    getAllRestaurants,
    blockRestaurant,
    unblockRestaurant
} from "../../services/adminService";

function ApprovedRestaurantsPage() {

    const [restaurants, setRestaurants] = useState([]);

    useEffect(() => {
        loadRestaurants();
    }, []);

    const loadRestaurants = async () => {

        try {

            const data = await getAllRestaurants();

            const approvedRestaurants = data.filter(
                restaurant =>
                    restaurant.status === "APPROVED" ||
                    restaurant.status === "BLOCKED"
            );

            setRestaurants(approvedRestaurants);

        } catch (error) {

            console.error(error);

        }

    };

    const handleBlock = async (id) => {

        try {

            await blockRestaurant(id);

            loadRestaurants();

        } catch (error) {

            console.error(error);

            alert("Unable to block restaurant");

        }

    };

    const handleUnblock = async (id) => {

        try {

            await unblockRestaurant(id);

            loadRestaurants();

        } catch (error) {

            console.error(error);

            alert("Unable to unblock restaurant");

        }

    };

    return (

        <div>

            <h1 className="text-4xl font-bold mb-8">

                Approved Restaurants

            </h1>

            {

                restaurants.length === 0 ?

                    (

                        <div className="bg-white rounded-xl shadow p-10 text-center">

                            <h2 className="text-2xl font-semibold">

                                No Approved Restaurants

                            </h2>

                        </div>

                    )

                    :

                    (

                        <div className="space-y-6">

                            {

                                restaurants.map((restaurant) => (

                                    <div
                                        key={restaurant.id}
                                        className="bg-white rounded-xl shadow-lg p-6 flex justify-between"
                                    >

                                        <div>

                                            <h2 className="text-3xl font-bold">

                                                {restaurant.name}

                                            </h2>

                                            <p className="text-gray-500 mt-2">

                                                {restaurant.description}

                                            </p>

                                            <p className="mt-2">

                                                <strong>Address :</strong> {restaurant.address}

                                            </p>

                                            <p className="mt-2">

                                                <strong>Phone :</strong> {restaurant.phone}

                                            </p>

                                            <p className="mt-3">

                                                <strong>Status :</strong>{" "}

                                                <span
                                                    className={
                                                        restaurant.status === "APPROVED"
                                                            ? "text-green-600 font-bold"
                                                            : "text-red-600 font-bold"
                                                    }
                                                >
                                                    {restaurant.status}
                                                </span>

                                            </p>

                                        </div>

                                        <div className="flex flex-col justify-center">

                                            {

                                                restaurant.status === "APPROVED" ?

                                                    (

                                                        <button
                                                            onClick={() => handleBlock(restaurant.id)}
                                                            className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-lg"
                                                        >
                                                            Block
                                                        </button>

                                                    )

                                                    :

                                                    (

                                                        <button
                                                            onClick={() => handleUnblock(restaurant.id)}
                                                            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg"
                                                        >
                                                            Unblock
                                                        </button>

                                                    )

                                            }

                                        </div>

                                    </div>

                                ))

                            }

                        </div>

                    )

            }

        </div>

    );

}

export default ApprovedRestaurantsPage;