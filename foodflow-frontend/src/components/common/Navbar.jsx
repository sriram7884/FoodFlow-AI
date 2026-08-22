import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";

import { useAuth } from "../../context/AuthContext";
import NotificationBell from "../common/NotificationBell";

function Navbar() {

    const [search, setSearch] = useState("");

    const { isAuthenticated, logout } = useAuth();

    return (

        <nav className="sticky top-0 z-50 bg-slate-950 shadow-lg">

            <div className="max-w-7xl mx-auto h-16 px-6 flex items-center justify-between">

                <Link
                    to="/"
                    className="text-3xl font-extrabold text-orange-500"
                >
                    FoodFlow-AI
                </Link>

                <input
                    type="text"
                    placeholder="Search food..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="hidden lg:block w-80 px-4 py-2 rounded-lg bg-slate-800 text-white outline-none focus:ring-2 focus:ring-orange-500"
                />

                <div className="flex items-center gap-6">

                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            isActive
                                ? "text-orange-500 font-semibold"
                                : "text-white hover:text-orange-500 transition"
                        }
                    >
                        Home
                    </NavLink>

                    <NavLink
                        to="/orders"
                        className={({ isActive }) =>
                            isActive
                                ? "text-orange-500 font-semibold"
                                : "text-white hover:text-orange-500 transition"
                        }
                    >
                        Orders
                    </NavLink>

                    {isAuthenticated && (
                        <NotificationBell />
                    )}

                    <NavLink
                        to="/cart"
                        className={({ isActive }) =>
                            isActive
                                ? "text-orange-500 text-xl"
                                : "text-white text-xl hover:text-orange-500 transition"
                        }
                    >
                        <FaShoppingCart />
                    </NavLink>

                    {isAuthenticated ? (

                        <button
                            onClick={logout}
                            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
                        >
                            Logout
                        </button>

                    ) : (

                        <Link
                            to="/login"
                            className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition"
                        >
                            Login
                        </Link>

                    )}

                </div>

            </div>

        </nav>

    );

}

export default Navbar;