import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    getMyRestaurant,
    createCategory
} from "../../services/restaurantService";

function AddCategoryPage() {

    const navigate = useNavigate();

    const [restaurantId, setRestaurantId] = useState(null);

    const [name, setName] = useState("");

    useEffect(() => {

        loadRestaurant();

    }, []);

    const loadRestaurant = async () => {

        try {

            const restaurant = await getMyRestaurant();

            setRestaurantId(restaurant.id);

        } catch (error) {

            console.error(error);

        }

    };

    const handleSubmit = async (event) => {

        event.preventDefault();

        if (!name.trim()) {

            alert("Category name is required");

            return;

        }

        try {

            await createCategory(restaurantId, {
                name
            });

            alert("Category created successfully");

            navigate("/restaurant/categories");

        } catch (error) {

            console.error(error);

            alert("Failed to create category");

        }

    };

    return (

        <div className="max-w-2xl">

            <h1 className="text-4xl font-bold mb-8">

                Add Category

            </h1>

            <form
                onSubmit={handleSubmit}
                className="bg-white shadow-lg rounded-xl p-8"
            >

                <div className="mb-6">

                    <label className="block font-semibold mb-2">

                        Category Name

                    </label>

                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
                        placeholder="Enter category name"
                    />

                </div>

                <button
                    type="submit"
                    className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg"
                >
                    Create Category
                </button>

            </form>

        </div>

    );

}

export default AddCategoryPage;