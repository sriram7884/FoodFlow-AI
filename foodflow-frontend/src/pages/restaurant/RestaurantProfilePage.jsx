import { useEffect, useState } from "react";

import {
    getMyRestaurant,
    updateRestaurant
} from "../../services/restaurantService";

function RestaurantProfilePage() {

    const [restaurant, setRestaurant] = useState({

        name: "",
        description: "",
        address: "",
        phone: "",
        imageUrl: ""

    });

    useEffect(() => {

        loadRestaurant();

    }, []);

    const loadRestaurant = async () => {

        try {

            const data = await getMyRestaurant();

            setRestaurant(data);

        } catch (error) {

            console.error(error);

        }

    };

    const handleChange = (e) => {

        setRestaurant({

            ...restaurant,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await updateRestaurant(restaurant);

            alert("Restaurant updated successfully");

        } catch (error) {

            console.error(error);

            alert("Unable to update restaurant");

        }

    };

    return (

        <div className="max-w-3xl">

            <h1 className="text-4xl font-bold mb-8">

                Restaurant Profile

            </h1>

            <form
                onSubmit={handleSubmit}
                className="bg-white shadow rounded-xl p-8 space-y-5"
            >

                <input
                    name="name"
                    value={restaurant.name}
                    onChange={handleChange}
                    placeholder="Restaurant Name"
                    className="w-full border p-3 rounded-lg"
                />

                <textarea
                    name="description"
                    value={restaurant.description}
                    onChange={handleChange}
                    placeholder="Description"
                    className="w-full border p-3 rounded-lg"
                />

                <input
                    name="address"
                    value={restaurant.address}
                    onChange={handleChange}
                    placeholder="Address"
                    className="w-full border p-3 rounded-lg"
                />

                <input
                    name="phone"
                    value={restaurant.phone}
                    onChange={handleChange}
                    placeholder="Phone"
                    className="w-full border p-3 rounded-lg"
                />

                <input
                    name="imageUrl"
                    value={restaurant.imageUrl}
                    onChange={handleChange}
                    placeholder="Image URL"
                    className="w-full border p-3 rounded-lg"
                />

                <button
                    className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg"
                >

                    Save Changes

                </button>

            </form>

        </div>

    );

}

export default RestaurantProfilePage;