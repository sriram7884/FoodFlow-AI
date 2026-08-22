import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

import NotificationBell from "../common/NotificationBell";

function RestaurantNavbar() {

    const { logout } = useAuth();

    return (

        <nav className="bg-slate-900 h-16 flex items-center justify-between px-8 shadow-lg">

            <Link
                to="/restaurant/dashboard"
                className="text-3xl font-bold text-orange-500"
            >
                FoodFlow-AI
            </Link>

            <div className="flex items-center gap-6">

                <span className="text-white text-lg">
                    Restaurant Panel
                </span>

                <NotificationBell />

                <button
                    onClick={logout}
                    className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg transition"
                >
                    Logout
                </button>

            </div>

        </nav>

    );

}

export default RestaurantNavbar;