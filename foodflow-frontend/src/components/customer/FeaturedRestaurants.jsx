import { useEffect, useMemo, useState } from "react";

import RestaurantCard from "./RestaurantCard";

import { getRestaurants } from "../../services/restaurantService";

function FeaturedRestaurants({
    search,
    setSearch,
    selectedCategory
}) {

    const [restaurants, setRestaurants] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadRestaurants();

    }, []);

    const loadRestaurants = async () => {

        try {

            setLoading(true);

            const data = await getRestaurants();

            setRestaurants(data);

        } catch (error) {

            console.error(
                "Failed to load restaurants",
                error
            );

        } finally {

            setLoading(false);

        }

    };

    const filteredRestaurants = useMemo(() => {

        return restaurants.filter((restaurant) => {

            const searchText =
                search?.trim().toLowerCase() || "";

            const categoryText =
                selectedCategory?.trim().toLowerCase() || "";

            const searchableText = [

                restaurant.name,

                restaurant.description,

                restaurant.address

            ]
                .filter(Boolean)
                .join(" ")
                .toLowerCase();

            const matchesSearch =
                !searchText ||
                searchableText.includes(searchText);

            const matchesCategory =
                !categoryText ||
                searchableText.includes(categoryText);

            return (
                matchesSearch &&
                matchesCategory
            );

        });

    }, [
        restaurants,
        search,
        selectedCategory
    ]);

    if (loading) {

        return (

            <section className="py-20 bg-slate-100">

                <div className="max-w-7xl mx-auto px-6">

                    <h2 className="text-4xl font-bold text-center">
                        Featured Restaurants
                    </h2>

                    <p className="text-center text-gray-500 mt-10 text-lg">
                        Loading restaurants...
                    </p>

                </div>

            </section>

        );

    }

    return (

        <section className="py-20 bg-slate-100">

            <div className="max-w-7xl mx-auto px-6">

                <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6">

                    <div>

                        <h2 className="text-4xl font-bold">
                            Featured Restaurants
                        </h2>

                        <p className="text-gray-500 mt-3">
                            Discover the best restaurants near you.
                        </p>

                    </div>

                    <div className="w-full md:w-96">

                        <input
                            type="text"
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                            placeholder="Search restaurants..."
                            className="w-full bg-white border border-gray-300 rounded-xl px-5 py-3 outline-none focus:ring-2 focus:ring-orange-500"
                        />

                    </div>

                </div>

                {(search || selectedCategory) && (

                    <div className="flex flex-wrap items-center gap-3 mt-6">

                        {search && (

                            <span className="bg-orange-100 text-orange-600 px-4 py-2 rounded-full font-semibold">

                                Search: {search}

                            </span>

                        )}

                        {selectedCategory && (

                            <span className="bg-orange-100 text-orange-600 px-4 py-2 rounded-full font-semibold">

                                Category: {selectedCategory}

                            </span>

                        )}

                        <button
                            onClick={() => setSearch("")}
                            className="text-gray-600 hover:text-orange-500 font-semibold"
                        >
                            Clear Search
                        </button>

                    </div>

                )}

                {filteredRestaurants.length === 0 ? (

                    <div className="bg-white rounded-2xl shadow p-12 text-center mt-12">

                        <h3 className="text-2xl font-bold">
                            No Restaurants Found
                        </h3>

                        <p className="text-gray-500 mt-3">

                            Try a different search or category.

                        </p>

                        <div className="flex justify-center gap-3 mt-6">

                            {search && (

                                <button
                                    onClick={() =>
                                        setSearch("")
                                    }
                                    className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg"
                                >
                                    Clear Search
                                </button>

                            )}

                            {selectedCategory && (

                                <button
                                    onClick={() =>
                                        window.scrollTo({
                                            top: 300,
                                            behavior: "smooth"
                                        })
                                    }
                                    className="bg-slate-700 hover:bg-slate-800 text-white px-6 py-3 rounded-lg"
                                >
                                    Change Category
                                </button>

                            )}

                        </div>

                    </div>

                ) : (

                    <>

                        <p className="text-gray-500 mt-10">
                            {filteredRestaurants.length} restaurant
                            {filteredRestaurants.length !== 1
                                ? "s"
                                : ""} found
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-6">

                            {filteredRestaurants.map(
                                (restaurant) => (

                                    <RestaurantCard
                                        key={restaurant.id}
                                        restaurant={restaurant}
                                    />

                                )
                            )}

                        </div>

                    </>

                )}

            </div>

        </section>

    );

}

export default FeaturedRestaurants;