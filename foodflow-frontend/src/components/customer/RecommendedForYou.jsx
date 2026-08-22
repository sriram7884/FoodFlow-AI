import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getRecommendations } from "../../services/recommendationService";

function RecommendedForYou() {

    const [recommendations, setRecommendations] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadRecommendations();

    }, []);

    const loadRecommendations = async () => {

        try {

            setLoading(true);

            const response = await getRecommendations();

            setRecommendations(response.data || []);

        } catch (error) {

            console.error(
                "Failed to load recommendations",
                error
            );

        } finally {

            setLoading(false);

        }

    };

    if (loading) {

        return (

            <section className="py-16 bg-white">

                <div className="max-w-7xl mx-auto px-6">

                    <h2 className="text-4xl font-bold">
                        Recommended For You 🤖
                    </h2>

                    <p className="text-gray-500 mt-3">
                        Finding food you may love...
                    </p>

                </div>

            </section>

        );

    }

    if (recommendations.length === 0) {

        return null;

    }

    return (

        <section className="py-16 bg-white">

            <div className="max-w-7xl mx-auto px-6">

                <div className="mb-8">

                    <h2 className="text-4xl font-bold">
                        Recommended For You 🤖
                    </h2>

                    <p className="text-gray-500 mt-3">
                        Personalized recommendations based on your food preferences.
                    </p>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

                    {recommendations.map((item) => (

                        <div
                            key={item.id}
                            className="bg-slate-50 rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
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

                            <div className="p-5">

                                <p className="text-sm text-orange-500 font-semibold">
                                    {item.categoryName}
                                </p>

                                <h3 className="text-xl font-bold mt-1">
                                    {item.name}
                                </h3>

                                <p className="text-gray-500 text-sm mt-2 line-clamp-2">
                                    {item.description}
                                </p>

                                <div className="flex justify-between items-center mt-5">

                                    <p className="text-orange-600 font-bold text-lg">
                                        ₹ {item.price}
                                    </p>

                                    <Link
                                        to={`/restaurants/${item.restaurantId}`}
                                        className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg text-sm"
                                    >
                                        View Restaurant
                                    </Link>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </section>

    );

}

export default RecommendedForYou;