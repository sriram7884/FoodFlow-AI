import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";

import {
    getOrderById,
    cancelOrder
} from "../../services/orderService";

import { createReview } from "../../services/reviewService";

const orderStages = [
    "PENDING",
    "ACCEPTED",
    "PREPARING",
    "READY",
    "OUT_FOR_DELIVERY",
    "DELIVERED"
];

function getStageIndex(status) {
    return orderStages.indexOf(status);
}

function OrderTracking({ status }) {

    if (status === "CANCELLED") {

        return (
            <div className="mt-10 bg-red-50 border border-red-200 rounded-xl p-6">

                <h3 className="text-2xl font-bold text-red-600">
                    Order Cancelled
                </h3>

                <p className="text-red-500 mt-2">
                    This order has been cancelled.
                </p>

            </div>
        );

    }

    const currentIndex = getStageIndex(status);

    return (
        <div className="mt-10">

            <h3 className="text-2xl font-bold mb-8">
                Order Tracking
            </h3>

            <div className="relative">

                <div className="hidden md:block absolute top-6 left-0 right-0 h-1 bg-gray-200" />

                <div
                    className="hidden md:block absolute top-6 left-0 h-1 bg-orange-500 transition-all duration-500"
                    style={{
                        width:
                            currentIndex <= 0
                                ? "0%"
                                : `${(
                                    currentIndex /
                                    (orderStages.length - 1)
                                ) * 100}%`
                    }}
                />

                <div className="grid grid-cols-1 md:grid-cols-6 gap-6 relative">

                    {orderStages.map((stage, index) => {

                        const completed = index <= currentIndex;
                        const active = index === currentIndex;

                        return (
                            <div
                                key={stage}
                                className="flex md:flex-col items-center md:text-center gap-3"
                            >

                                <div
                                    className={`w-12 h-12 rounded-full flex items-center justify-center font-bold border-4 transition ${
                                        completed
                                            ? "bg-orange-500 border-orange-500 text-white"
                                            : "bg-white border-gray-300 text-gray-400"
                                    } ${
                                        active
                                            ? "ring-4 ring-orange-100"
                                            : ""
                                    }`}
                                >
                                    {completed ? "✓" : index + 1}
                                </div>

                                <div>

                                    <p
                                        className={`font-semibold ${
                                            completed
                                                ? "text-orange-600"
                                                : "text-gray-400"
                                        }`}
                                    >
                                        {stage.replaceAll("_", " ")}
                                    </p>

                                    {active && (
                                        <p className="text-sm text-gray-500 mt-1">
                                            Current Status
                                        </p>
                                    )}

                                </div>

                            </div>
                        );

                    })}

                </div>

            </div>

        </div>
    );

}

function OrderDetailsPage() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [order, setOrder] = useState(null);

    const [loading, setLoading] = useState(true);

    const [cancelling, setCancelling] = useState(false);

    const [rating, setRating] = useState(5);

    const [comment, setComment] = useState("");

    const [reviewSubmitting, setReviewSubmitting] = useState(false);

    const [reviewSubmitted, setReviewSubmitted] = useState(false);

    useEffect(() => {

        loadOrder();

    }, [id]);

    const loadOrder = async () => {

        try {

            setLoading(true);

            const response = await getOrderById(id);

            setOrder(response.data);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    };

    const handleCancel = async () => {

        const confirmed = window.confirm(
            "Are you sure you want to cancel this order?"
        );

        if (!confirmed) {
            return;
        }

        try {

            setCancelling(true);

            const response = await cancelOrder(id);

            setOrder(response.data);

            alert("Order cancelled successfully");

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Unable to cancel order"
            );

        } finally {

            setCancelling(false);

        }

    };

    const handleSubmitReview = async () => {

        if (!comment.trim()) {

            alert("Please enter a comment");

            return;

        }

        try {

            setReviewSubmitting(true);

            await createReview(
                order.orderId,
                rating,
                comment.trim()
            );

            setReviewSubmitted(true);

            setComment("");

            alert("Review submitted successfully");

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Unable to submit review"
            );

        } finally {

            setReviewSubmitting(false);

        }

    };

    if (loading) {

        return (
            <div className="py-20 text-center">

                <h1 className="text-4xl font-bold">
                    Loading Order...
                </h1>

            </div>
        );

    }

    if (!order) {

        return (
            <div className="py-20 text-center">

                <h1 className="text-4xl font-bold">
                    Order Not Found
                </h1>

                <Link
                    to="/orders"
                    className="inline-block mt-6 bg-orange-500 text-white px-6 py-3 rounded-lg"
                >
                    Back to Orders
                </Link>

            </div>
        );

    }

    return (
        <div className="max-w-6xl mx-auto py-10 px-6">

            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-8">

                <div>

                    <h1 className="text-5xl font-bold">
                        Order Details
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Order #{order.orderId}
                    </p>

                </div>

                <Link
                    to="/orders"
                    className="bg-slate-700 hover:bg-slate-800 text-white px-5 py-3 rounded-lg text-center"
                >
                    Back to Orders
                </Link>

            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8">

                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6">

                    <div>

                        <h2 className="text-3xl font-bold">
                            {order.restaurantName}
                        </h2>

                        <p className="text-gray-500 mt-2">
                            Order #{order.orderId}
                        </p>

                    </div>

                    <div className="text-left md:text-right">

                        <span className="inline-block bg-orange-100 text-orange-600 px-5 py-2 rounded-full font-bold">
                            {order.status.replaceAll("_", " ")}
                        </span>

                        <p className="text-2xl font-bold text-orange-500 mt-3">
                            ₹ {order.totalAmount}
                        </p>

                    </div>

                </div>

                <OrderTracking status={order.status} />

                {order.status === "PENDING" && (

                    <div className="mt-8 pt-8 border-t">

                        <button
                            onClick={handleCancel}
                            disabled={cancelling}
                            className="bg-red-500 hover:bg-red-600 disabled:bg-gray-400 text-white px-6 py-3 rounded-lg font-semibold"
                        >
                            {cancelling
                                ? "Cancelling..."
                                : "Cancel Order"}
                        </button>

                        <p className="text-sm text-gray-500 mt-2">
                            You can cancel the order only while it is pending.
                        </p>

                    </div>

                )}

                <div className="border-t mt-10 pt-8">

                    <h3 className="text-2xl font-bold mb-5">
                        Ordered Items
                    </h3>

                    {order.items?.map((item, index) => (

                        <div
                            key={index}
                            className="border rounded-xl p-5 mb-4 flex justify-between items-center"
                        >

                            <div>

                                <h4 className="text-xl font-semibold">
                                    {item.name || item.itemName}
                                </h4>

                                <p className="text-gray-500 mt-1">
                                    Quantity : {item.quantity}
                                </p>

                            </div>

                            <div className="text-right">

                                <p className="font-bold text-orange-500">
                                    ₹ {item.price}
                                </p>

                                {item.subtotal !== undefined && (
                                    <p className="text-sm text-gray-500 mt-1">
                                        Subtotal: ₹ {item.subtotal}
                                    </p>
                                )}

                            </div>

                        </div>

                    ))}

                </div>

                {order.status === "DELIVERED" && (

                    <div className="border-t mt-10 pt-8">

                        <h3 className="text-2xl font-bold">
                            Rate Your Order
                        </h3>

                        <p className="text-gray-500 mt-2">
                            Share your experience with {order.restaurantName}.
                        </p>

                        {reviewSubmitted ? (

                            <div className="mt-6 bg-green-50 border border-green-200 text-green-700 rounded-xl p-6 font-semibold">
                                Thank you! Your review has been submitted successfully.
                            </div>

                        ) : (

                            <div className="mt-6 bg-gray-50 rounded-xl p-6">

                                <label className="block font-semibold mb-3">
                                    Rating
                                </label>

                                <div className="flex gap-2 mb-6">

                                    {[1, 2, 3, 4, 5].map((value) => (

                                        <button
                                            key={value}
                                            type="button"
                                            onClick={() => setRating(value)}
                                            className={`text-4xl transition ${
                                                value <= rating
                                                    ? "text-orange-500"
                                                    : "text-gray-300"
                                            }`}
                                        >
                                            ★
                                        </button>

                                    ))}

                                </div>

                                <label className="block font-semibold mb-3">
                                    Comment
                                </label>

                                <textarea
                                    value={comment}
                                    onChange={(event) =>
                                        setComment(event.target.value)
                                    }
                                    rows="5"
                                    placeholder="Tell us about your experience..."
                                    className="w-full border border-gray-300 rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-orange-500 resize-none"
                                />

                                <button
                                    onClick={handleSubmitReview}
                                    disabled={reviewSubmitting}
                                    className="mt-5 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-400 text-white px-8 py-3 rounded-lg font-semibold"
                                >
                                    {reviewSubmitting
                                        ? "Submitting..."
                                        : "Submit Review"}
                                </button>

                            </div>

                        )}

                    </div>

                )}

                <div className="flex justify-end mt-8">

                    <button
                        onClick={() => navigate("/")}
                        className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg"
                    >
                        Order More Food
                    </button>

                </div>

            </div>

        </div>
    );

}

export default OrderDetailsPage;