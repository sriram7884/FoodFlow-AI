import { useEffect, useState } from "react";

import {
    getRestaurantReviews,
    getRestaurantRating
} from "../../services/reviewService";

function RestaurantReviews({ restaurantId }) {

    const [reviews, setReviews] = useState([]);

    const [rating, setRating] = useState({
        averageRating: 0,
        totalReviews: 0
    });

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadReviews();

    }, [restaurantId]);

    const loadReviews = async () => {

        try {

            setLoading(true);

            const [
                reviewsResponse,
                ratingResponse
            ] = await Promise.all([
                getRestaurantReviews(restaurantId),
                getRestaurantRating(restaurantId)
            ]);

            setReviews(
                reviewsResponse.data || []
            );

            setRating(
                ratingResponse.data || {
                    averageRating: 0,
                    totalReviews: 0
                }
            );

        } catch (error) {

            console.error(
                "Failed to load reviews",
                error
            );

        } finally {

            setLoading(false);

        }

    };

    if (loading) {

        return (

            <section className="mt-12">

                <h2 className="text-3xl font-bold">
                    Reviews & Ratings
                </h2>

                <p className="text-gray-500 mt-4">
                    Loading reviews...
                </p>

            </section>

        );

    }

    return (

        <section className="mt-12">

            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-6 mb-8">

                <div>

                    <h2 className="text-3xl font-bold">
                        Reviews & Ratings
                    </h2>

                    <p className="text-gray-500 mt-2">
                        What customers are saying about this restaurant.
                    </p>

                </div>

                <div className="bg-white rounded-xl shadow-md px-6 py-4">

                    <div className="flex items-center gap-3">

                        <span className="text-4xl font-bold text-orange-500">
                            {rating.averageRating}
                        </span>

                        <div>

                            <div className="text-orange-500 text-xl">

                                {"★".repeat(
                                    Math.round(
                                        rating.averageRating
                                    )
                                )}

                                {"☆".repeat(
                                    5 -
                                    Math.round(
                                        rating.averageRating
                                    )
                                )}

                            </div>

                            <p className="text-gray-500 text-sm">
                                {rating.totalReviews} review
                                {rating.totalReviews !== 1
                                    ? "s"
                                    : ""}
                            </p>

                        </div>

                    </div>

                </div>

            </div>

            {reviews.length === 0 ? (

                <div className="bg-white rounded-xl shadow-md p-10 text-center">

                    <h3 className="text-2xl font-semibold">
                        No Reviews Yet
                    </h3>

                    <p className="text-gray-500 mt-2">
                        Be the first customer to review this restaurant.
                    </p>

                </div>

            ) : (

                <div className="space-y-5">

                    {reviews.map((review) => (

                        <div
                            key={review.reviewId}
                            className="bg-white rounded-xl shadow-md p-6"
                        >

                            <div className="flex justify-between items-start gap-4">

                                <div>

                                    <h3 className="text-xl font-bold">
                                        {review.customerName}
                                    </h3>

                                    <div className="text-orange-500 text-lg mt-1">

                                        {"★".repeat(
                                            review.rating
                                        )}

                                        {"☆".repeat(
                                            5 - review.rating
                                        )}

                                    </div>

                                </div>

                                <span className="text-sm text-gray-400">

                                    {review.reviewTime
                                        ? new Date(
                                            review.reviewTime
                                        ).toLocaleDateString()
                                        : ""}

                                </span>

                            </div>

                            <p className="text-gray-600 mt-4">
                                {review.comment}
                            </p>

                        </div>

                    ))}

                </div>

            )}

        </section>

    );

}

export default RestaurantReviews;