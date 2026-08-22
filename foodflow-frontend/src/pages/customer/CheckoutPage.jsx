import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    getCart
} from "../../services/cartService";

import {
    checkout
} from "../../services/orderService";

function CheckoutPage() {

    const navigate = useNavigate();

    const [cart, setCart] = useState(null);

    const [address, setAddress] = useState("");

    const [loading, setLoading] = useState(true);

    const [placingOrder, setPlacingOrder] = useState(false);

    useEffect(() => {

        loadCart();

    }, []);

    const loadCart = async () => {

        try {

            setLoading(true);

            const data = await getCart();

            setCart(data);

        } catch (error) {

            console.error(error);

            setCart(null);

        } finally {

            setLoading(false);

        }

    };

    const handlePlaceOrder = async () => {

        if (!address.trim()) {

            alert("Please enter your delivery address");

            return;

        }

        try {

            setPlacingOrder(true);

            await checkout(address.trim());

            alert("Order placed successfully");

            navigate("/orders", {
                replace: true
            });

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Unable to place order"
            );

        } finally {

            setPlacingOrder(false);

        }

    };

    if (loading) {

        return (

            <div className="py-20 text-center">

                <h1 className="text-4xl font-bold">
                    Loading Checkout...
                </h1>

            </div>

        );

    }

    if (!cart || !cart.items || cart.items.length === 0) {

        return (

            <div className="py-20 text-center">

                <h1 className="text-4xl font-bold">
                    Your Cart is Empty
                </h1>

                <p className="text-gray-500 mt-4">
                    Add some food before proceeding to checkout.
                </p>

                <button
                    onClick={() => navigate("/")}
                    className="mt-6 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg"
                >
                    Browse Restaurants
                </button>

            </div>

        );

    }

    return (

        <div className="max-w-6xl mx-auto py-10 px-6">

            <div className="mb-10">

                <h1 className="text-5xl font-bold">
                    Checkout
                </h1>

                <p className="text-gray-500 mt-2">
                    Review your order and enter your delivery address.
                </p>

            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                <div className="lg:col-span-2 space-y-8">

                    <div className="bg-white rounded-2xl shadow-lg p-8">

                        <h2 className="text-2xl font-bold mb-6">
                            Delivery Address
                        </h2>

                        <textarea
                            value={address}
                            onChange={(event) =>
                                setAddress(event.target.value)
                            }
                            rows="5"
                            placeholder="Enter your complete delivery address"
                            className="w-full border border-gray-300 rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-orange-500 resize-none"
                        />

                        <p className="text-sm text-gray-500 mt-2">
                            Please provide enough detail for the delivery partner to find you.
                        </p>

                    </div>

                    <div className="bg-white rounded-2xl shadow-lg p-8">

                        <div className="flex justify-between items-center mb-6">

                            <h2 className="text-2xl font-bold">
                                Order Items
                            </h2>

                            <span className="text-gray-500">
                                {cart.items.length} item
                                {cart.items.length !== 1 ? "s" : ""}
                            </span>

                        </div>

                        <div className="space-y-5">

                            {cart.items.map((item) => (

                                <div
                                    key={item.menuItemId}
                                    className="flex justify-between items-center border-b pb-5"
                                >

                                    <div>

                                        <h3 className="text-lg font-semibold">
                                            {item.name ||
                                                item.itemName}
                                        </h3>

                                        <p className="text-gray-500 mt-1">
                                            Quantity : {item.quantity}
                                        </p>

                                        <p className="text-sm text-gray-500 mt-1">
                                            ₹ {item.price} each
                                        </p>

                                    </div>

                                    <p className="font-bold text-orange-500">
                                        ₹ {item.price *
                                            item.quantity}
                                    </p>

                                </div>

                            ))}

                        </div>

                    </div>

                </div>

                <div>

                    <div className="bg-white rounded-2xl shadow-lg p-8 sticky top-24">

                        <h2 className="text-2xl font-bold mb-6">
                            Order Summary
                        </h2>

                        <div className="flex justify-between text-gray-600 mb-4">

                            <span>
                                Restaurant
                            </span>

                            <span className="font-semibold text-right">
                                {cart.restaurantName}
                            </span>

                        </div>

                        <div className="flex justify-between text-gray-600 mb-4">

                            <span>
                                Items
                            </span>

                            <span>
                                {cart.items.reduce(
                                    (total, item) =>
                                        total + item.quantity,
                                    0
                                )}
                            </span>

                        </div>

                        <div className="border-t pt-5 mt-5">

                            <div className="flex justify-between items-center">

                                <span className="text-xl font-bold">
                                    Total
                                </span>

                                <span className="text-2xl font-bold text-orange-500">
                                    ₹ {cart.totalAmount}
                                </span>

                            </div>

                        </div>

                        <button
                            onClick={handlePlaceOrder}
                            disabled={
                                placingOrder ||
                                !address.trim()
                            }
                            className="w-full mt-8 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-400 text-white py-4 rounded-xl font-bold text-lg transition"
                        >
                            {placingOrder
                                ? "Placing Order..."
                                : "Place Order"}
                        </button>

                        <button
                            onClick={() =>
                                navigate("/cart")
                            }
                            disabled={placingOrder}
                            className="w-full mt-3 bg-slate-700 hover:bg-slate-800 disabled:bg-gray-400 text-white py-3 rounded-xl font-semibold"
                        >
                            Back to Cart
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default CheckoutPage;