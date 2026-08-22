function CartItemCard({ item }) {

    return (

        <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6">

            <div className="flex justify-between items-center">

                <div className="space-y-2">

                    <h2 className="text-2xl font-bold text-slate-800">

                        {item.name}

                    </h2>

                    <p className="text-gray-600">

                        Price : ₹ {item.price}

                    </p>

                    <p className="text-gray-600">

                        Quantity : {item.quantity}

                    </p>

                    <p className="text-orange-500 font-bold text-lg">

                        Subtotal : ₹ {item.subtotal}

                    </p>

                </div>

                <div>

                    <span className="bg-orange-100 text-orange-600 px-4 py-2 rounded-full font-semibold">

                        In Cart

                    </span>

                </div>

            </div>

        </div>

    );

}

export default CartItemCard;