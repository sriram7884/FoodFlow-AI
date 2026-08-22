import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaBell } from "react-icons/fa";

import { getNotifications } from "../../services/notificationService";

function NotificationBell() {

    const [unreadCount, setUnreadCount] = useState(0);

    const loadNotifications = async () => {

        try {

            const response = await getNotifications();

            const notifications = response.data || [];

            const unread = notifications.filter(
                notification => !notification.isRead
            ).length;

            setUnreadCount(unread);

        } catch (error) {

            console.error(error);

        }

    };

    useEffect(() => {

        loadNotifications();

        const interval = setInterval(() => {
            loadNotifications();
        }, 30000);

        return () => {
            clearInterval(interval);
        };

    }, []);

    return (

        <Link
            to="/notifications"
            className="relative text-white hover:text-orange-400 transition"
            title="Notifications"
        >

            <FaBell className="text-2xl" />

            {unreadCount > 0 && (

                <span className="absolute -top-2 -right-2 min-w-[20px] h-5 px-1 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">

                    {unreadCount > 99
                        ? "99+"
                        : unreadCount}

                </span>

            )}

        </Link>

    );

}

export default NotificationBell;