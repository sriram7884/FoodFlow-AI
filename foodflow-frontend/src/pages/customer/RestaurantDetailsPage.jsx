import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

import RestaurantReviews from "../../components/customer/RestaurantReviews";

import {
    getRestaurantById,
    getCategories,
    getMenuItems
} from "../../services/restaurantService";

import { addToCart } from "../../services/cartService";

function RestaurantDetailsPage() {

    const { id } = useParams();

    const [restaurant, setRestaurant] = useState(null);

    const [categories, setCategories] = useState([]);

    const [menuItems, setMenuItems] = useState([]);

    const [loading, setLoading] = useState(true);

    const [selectedCategory, setSelectedCategory] = useState(null);

    const [addingItemId, setAddingItemId] = useState(null);

    useEffect(() => {

        loadRestaurant();

    }, [id]);

    const loadRestaurant = async () => {

        try {

            setLoading(true);

            const restaurantData =
                await getRestaurantById(id);

            setRestaurant(restaurantData);

            const categoryData =
                await getCategories(id);

            setCategories(categoryData);

            if (categoryData.length > 0) {

                setSelectedCategory(categoryData[0].id);

                const items =
                    await getMenuItems(categoryData[0].id);

                setMenuItems(items);

            } else {

                setMenuItems([]);

            }

        } catch (error) {

            console.error(
                "Failed to load restaurant",
                error
            );

        } finally {

            setLoading(false);

        }

    };

    const handleCategoryChange = async (categoryId) => {

        try {

            setSelectedCategory(categoryId);

            const items =
                await getMenuItems(categoryId);

            setMenuItems(items);

        } catch (error) {

            console.error(
                "Failed to load menu items",
                error
            );

        }

    };

    const handleAddToCart = async (item) => {

        try {

            setAddingItemId(item.id);

            await addToCart(item.id, 1);

            alert(`${item.name} added to cart`);

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Unable to add item to cart"
            );

        } finally {

            setAddingItemId(null);

        }

    };

    if (loading) {

        return (

            <div className="py-20 text-center">

                <h1 className="text-4xl font-bold">
                    Loading Restaurant...
                </h1>

            </div>

        );

    }

    if (!restaurant) {

        return (

            <div className="py-20 text-center">

                <h1 className="text-4xl font-bold">
                    Restaurant Not Found
                </h1>

                <Link
                    to="/"
                    className="inline-block mt-6 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg"
                >
                    Back to Restaurants
                </Link>

            </div>

        );

    }

    return (

        <div className="bg-slate-100 min-h-screen">

            <div className="max-w-7xl mx-auto px-6 py-10">

                <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

                    <div className="h-72 bg-orange-100">

                        {restaurant.imageUrl ? (

                            <img
                                src={restaurant.imageUrl}
                                alt={restaurant.name}
                                className="w-full h-full object-cover"
                                onError={(event) => {
                                    event.currentTarget.style.display = "none";
                                }}
                            />

                        ) : (

                            <div className="w-full h-full flex items-center justify-center text-7xl">
                                🍽️
                            </div>

                        )}

                    </div>

                    <div className="p-8">

                        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6">

                            <div>

                                <h1 className="text-4xl font-bold">
                                    {restaurant.name}
                                </h1>

                                <p className="text-gray-500 text-lg mt-3">
                                    {restaurant.description}
                                </p>

                                <p className="mt-4">

                                    <span className="font-semibold">
                                        Address:
                                    </span>{" "}

                                    {restaurant.address}

                                </p>

                                <p className="mt-2">

                                    <span className="font-semibold">
                                        Phone:
                                    </span>{" "}

                                    {restaurant.phone}

                                </p>

                            </div>

                            <Link
                                to="/cart"
                                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg text-center"
                            >
                                View Cart
                            </Link>

                        </div>

                    </div>

                </div>

                <div className="mt-10">

                    <h2 className="text-3xl font-bold mb-6">
                        Menu
                    </h2>

                    {categories.length === 0 ? (

                        <div className="bg-white rounded-xl shadow p-10 text-center">

                            <h3 className="text-2xl font-semibold">
                                No Categories Available
                            </h3>

                            <p className="text-gray-500 mt-2">
                                This restaurant has not added any menu categories yet.
                            </p>

                        </div>

                    ) : (

                        <>

                            <div className="flex flex-wrap gap-3 mb-8">

                                {categories.map((category) => (

                                    <button
                                        key={category.id}
                                        onClick={() =>
                                            handleCategoryChange(
                                                category.id
                                            )
                                        }
                                        className={`px-6 py-3 rounded-lg font-semibold transition ${
                                            selectedCategory === category.id
                                                ? "bg-orange-500 text-white"
                                                : "bg-white text-gray-700 hover:bg-orange-100"
                                        }`}
                                    >
                                        {category.name}
                                    </button>

                                ))}

                            </div>

                            {menuItems.length === 0 ? (

                                <div className="bg-white rounded-xl shadow p-10 text-center">

                                    <h3 className="text-2xl font-semibold">
                                        No Menu Items
                                    </h3>

                                    <p className="text-gray-500 mt-2">
                                        No items are available in this category.
                                    </p>

                                </div>

                            ) : (

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                                    {menuItems.map((item) => (

                                        <div
                                            key={item.id}
                                            className="bg-white rounded-2xl shadow-lg overflow-hidden"
                                        >

                                            <div className="h-48 bg-orange-100 flex items-center justify-center">

                                                {item.imageUrl ? (

                                                    <img
                                                        src={item.imageUrl}
                                                        alt={item.name}
                                                        className="w-full h-full object-cover"
                                                        onError={(event) => {
                                                            event.currentTarget.style.display = "none";
                                                        }}
                                                    />

                                                ) : (

                                                    <span className="text-6xl">
                                                        🍽️
                                                    </span>

                                                )}

                                            </div>

                                            <div className="p-6">

                                                <h3 className="text-2xl font-bold">
                                                    {item.name}
                                                </h3>

                                                <p className="text-gray-500 mt-2 min-h-12">
                                                    {item.description}
                                                </p>

                                                <div className="flex justify-between items-center mt-5">

                                                    <span className="text-xl font-bold text-orange-500">
                                                        ₹ {item.price}
                                                    </span>

                                                    <button
                                                        onClick={() =>
                                                            handleAddToCart(item)
                                                        }
                                                        disabled={
                                                            addingItemId === item.id
                                                        }
                                                        className="bg-orange-500 hover:bg-orange-600 disabled:bg-gray-400 text-white px-5 py-2 rounded-lg font-semibold"
                                                    >

                                                        {addingItemId === item.id
                                                            ? "Adding..."
                                                            : "Add to Cart"}

                                                    </button>

                                                </div>

                                            </div>

                                        </div>

                                    ))}

                                </div>

                            )}

                        </>

                    )}

                </div>

                <RestaurantReviews
                    restaurantId={id}
                />

            </div>

        </div>

    );

}

export default RestaurantDetailsPage;