import { Link } from "react-router-dom";
import { FaMapMarkerAlt } from "react-icons/fa";

function RestaurantCard({ restaurant }) {

    return (

        <Link
            to={`/restaurants/${restaurant.id}`}
            className="block"
        >

            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

                <div className="relative">

                    <img
                        src={
                            restaurant.imageUrl && restaurant.imageUrl.trim() !== ""
                                ? restaurant.imageUrl
                                : "https://placehold.co/600x400?text=FoodFlow-AI"
                        }
                        alt={restaurant.name}
                        className="w-full h-56 object-cover"
                    />

                    <span
                        className={`absolute top-4 right-4 px-3 py-1 rounded-full text-sm font-semibold text-white ${
                            restaurant.active
                                ? "bg-green-500"
                                : "bg-red-500"
                        }`}
                    >
                        {restaurant.active ? "Open" : "Closed"}
                    </span>

                </div>

                <div className="p-6">

                    <h3 className="text-2xl font-bold text-slate-800">
                        {restaurant.name}
                    </h3>

                    <p className="text-gray-500 mt-3 line-clamp-2">
                        {restaurant.description}
                    </p>

                    <div className="flex items-center gap-2 mt-5 text-orange-500">

                        <FaMapMarkerAlt />

                        <span className="text-sm">
                            {restaurant.address}
                        </span>

                    </div>

                    <button
                        className="w-full mt-6 bg-orange-500 text-white py-3 rounded-xl hover:bg-orange-600 transition font-semibold"
                    >
                        View Menu
                    </button>

                </div>

            </div>

        </Link>

    );

}

export default RestaurantCard;