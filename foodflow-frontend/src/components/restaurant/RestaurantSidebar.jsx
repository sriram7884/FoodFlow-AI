import { NavLink } from "react-router-dom";
import {
    FaChartLine,
    FaList,
    FaUtensils,
    FaClipboardList,
    FaStore
} from "react-icons/fa";

function RestaurantSidebar() {

    const menuItems = [

        {
            title: "Dashboard",
            icon: <FaChartLine />,
            path: "/restaurant/dashboard"
        },
        {
            title: "Categories",
            icon: <FaList />,
            path: "/restaurant/categories"
        },
        {
            title: "Menu Items",
            icon: <FaUtensils />,
            path: "/restaurant/menu"
        },
        {
            title: "Orders",
            icon: <FaClipboardList />,
            path: "/restaurant/orders"
        },
        {
            title: "Restaurant",
            icon: <FaStore />,
            path: "/restaurant/profile"
        }

    ];

    return (

        <aside className="w-72 min-h-[calc(100vh-64px)] bg-white shadow-lg">

            <div className="p-6 border-b">

                <h2 className="text-2xl font-bold text-orange-500">

                    Restaurant Panel

                </h2>

            </div>

            <nav className="mt-6">

                {

                    menuItems.map((item) => (

                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center gap-4 px-6 py-4 text-lg transition ${
                                    isActive
                                        ? "bg-orange-500 text-white"
                                        : "text-gray-700 hover:bg-orange-100"
                                }`
                            }
                        >
                            {item.icon}
                            {item.title}
                        </NavLink>

                    ))

                }

            </nav>

        </aside>

    );

}

export default RestaurantSidebar;