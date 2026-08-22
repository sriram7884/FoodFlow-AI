import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import CartItemCard from "../../components/customer/CartItemCard";

import {
    getCart,
    clearCart
} from "../../services/cartService";

function CartPage() {

    const navigate = useNavigate();

    const [cart, setCart] = useState(null);

    const [loading, setLoading] = useState(true);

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

    const clearMyCart = async () => {

        try {

            await clearCart();

            alert("Cart cleared successfully");

            loadCart();

        } catch (error) {

            console.error(error);

            alert("Unable to clear cart");

        }

    };

    if (loading) {

        return (

            <div className="py-20 text-center">

                <h1 className="text-4xl font-bold">
                    Loading Cart...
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
                    Add some delicious food from a restaurant.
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

            <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4">

                <div>

                    <h1 className="text-5xl font-bold">
                        Shopping Cart
                    </h1>

                    <p className="text-xl text-gray-500 mt-2">
                        {cart.restaurantName}
                    </p>

                </div>

                <p className="text-gray-500">
                    {cart.items.length} item
                    {cart.items.length !== 1 ? "s" : ""}
                </p>

            </div>

            <div className="space-y-6 mt-10">

                {cart.items.map((item) => (

                    <CartItemCard
                        key={item.menuItemId}
                        item={item}
                    />

                ))}

            </div>

            <div className="mt-10 bg-white rounded-2xl shadow-lg p-6">

                <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-6">

                    <div>

                        <p className="text-gray-500">
                            Order Total
                        </p>

                        <h2 className="text-4xl font-bold mt-1">
                            ₹ {cart.totalAmount}
                        </h2>

                    </div>

                    <div className="flex gap-4 flex-wrap">

                        <button
                            onClick={clearMyCart}
                            className="bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600 transition"
                        >
                            Clear Cart
                        </button>

                        <button
                            onClick={() =>
                                navigate("/checkout")
                            }
                            className="bg-orange-500 text-white px-8 py-3 rounded-lg hover:bg-orange-600 transition font-semibold"
                        >
                            Proceed to Checkout
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default CartPage;