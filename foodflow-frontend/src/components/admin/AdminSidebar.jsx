import { NavLink } from "react-router-dom";
import {
    FaChartLine,
    FaStore,
    FaCheckCircle,
    FaUsers,
    FaClipboardList
} from "react-icons/fa";

function AdminSidebar() {

    const menuItems = [

        {
            title: "Dashboard",
            icon: <FaChartLine />,
            path: "/admin/dashboard"
        },

        {
            title: "Pending Restaurants",
            icon: <FaStore />,
            path: "/admin/restaurants/pending"
        },

        {
            title: "Approved Restaurants",
            icon: <FaCheckCircle />,
            path: "/admin/restaurants"
        },

        {
            title: "Users",
            icon: <FaUsers />,
            path: "/admin/users"
        },

        {
            title: "Orders",
            icon: <FaClipboardList />,
            path: "/admin/orders"
        }

    ];

    return (

        <aside className="w-72 min-h-[calc(100vh-64px)] bg-white shadow-lg">

            <div className="p-6 border-b">

                <h2 className="text-2xl font-bold text-orange-500">

                    Admin Panel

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

export default AdminSidebar;