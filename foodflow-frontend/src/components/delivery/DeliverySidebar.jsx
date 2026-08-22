import { NavLink } from "react-router-dom";
import {
    FaChartLine,
    FaTruck,
    FaClipboardList,
    FaUser
} from "react-icons/fa";

function DeliverySidebar() {

    const menuItems = [

        {
            title: "Dashboard",
            icon: <FaChartLine />,
            path: "/delivery/dashboard"
        },

        {
            title: "Available Deliveries",
            icon: <FaTruck />,
            path: "/delivery/available"
        },

        {
            title: "My Deliveries",
            icon: <FaClipboardList />,
            path: "/delivery/orders"
        },

        {
            title: "Profile",
            icon: <FaUser />,
            path: "/delivery/profile"
        }

    ];

    return (

        <aside className="w-72 min-h-[calc(100vh-64px)] bg-white shadow-lg">

            <div className="p-6 border-b">

                <h2 className="text-2xl font-bold text-orange-500">
                    Delivery Panel
                </h2>

            </div>

            <nav className="mt-6">

                {menuItems.map((item) => (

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

                ))}

            </nav>

        </aside>

    );

}

export default DeliverySidebar;