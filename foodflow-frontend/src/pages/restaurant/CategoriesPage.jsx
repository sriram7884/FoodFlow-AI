import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    getMyRestaurant,
    getCategories,
    deleteCategory
} from "../../services/restaurantService";

function CategoriesPage() {

    const [restaurant, setRestaurant] = useState(null);

    const [categories, setCategories] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadData();

    }, []);

    const loadData = async () => {

        try {

            setLoading(true);

            const restaurantData = await getMyRestaurant();

            setRestaurant(restaurantData);

            const categoryData = await getCategories(
                restaurantData.id
            );

            setCategories(categoryData);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    };

    const handleDelete = async (categoryId) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this category?"
        );

        if (!confirmDelete) {

            return;

        }

        try {

            await deleteCategory(categoryId);

            alert("Category deleted successfully");

            loadData();

        } catch (error) {

            console.error(error);

            alert("Unable to delete category");

        }

    };

    if (loading) {

        return (

            <div className="flex justify-center items-center h-[70vh]">

                <h1 className="text-4xl font-bold">

                    Loading Categories...

                </h1>

            </div>

        );

    }

    return (

        <div>

            <div className="flex justify-between items-center mb-10">

                <div>

                    <h1 className="text-4xl font-bold">

                        Categories

                    </h1>

                    <p className="text-gray-500 mt-2">

                        {restaurant?.name}

                    </p>

                </div>

                <Link
                    to="/restaurant/categories/add"
                    className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg"
                >
                    Add Category
                </Link>

            </div>

            {

                categories.length === 0 ? (

                    <div className="bg-white rounded-xl shadow-lg p-16 text-center">

                        <h2 className="text-3xl font-bold">

                            No Categories Found

                        </h2>

                        <p className="text-gray-500 mt-3">

                            Create your first menu category.

                        </p>

                    </div>

                ) : (

                    <div className="space-y-5">

                        {

                            categories.map((category) => (

                                <div
                                    key={category.id}
                                    className="bg-white rounded-xl shadow-lg p-6 flex justify-between items-center"
                                >

                                    <div>

                                        <h2 className="text-2xl font-bold">

                                            {category.name}

                                        </h2>

                                    </div>

                                    <div className="flex gap-3">

                                        <button
                                            className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() =>
                                                handleDelete(category.id)
                                            }
                                            className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg"
                                        >
                                            Delete
                                        </button>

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

export default CategoriesPage;