import { useEffect, useState } from "react";
import {
    getNotifications,
    markNotificationAsRead,
    markAllNotificationsAsRead
} from "../../services/notificationService";

function NotificationsPage() {

    const [notifications, setNotifications] = useState([]);

    const [loading, setLoading] = useState(true);

    const loadNotifications = async () => {

        try {

            setLoading(true);

            const response = await getNotifications();

            setNotifications(response.data);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        loadNotifications();

    }, []);

    const handleRead = async (id) => {

        try {

            await markNotificationAsRead(id);

            setNotifications((current) =>
                current.map((notification) =>
                    notification.id === id
                        ? {
                            ...notification,
                            isRead: true
                        }
                        : notification
                )
            );

        } catch (error) {

            console.error(error);

        }

    };

    const handleReadAll = async () => {

        try {

            await markAllNotificationsAsRead();

            setNotifications((current) =>
                current.map((notification) => ({
                    ...notification,
                    isRead: true
                }))
            );

        } catch (error) {

            console.error(error);

        }

    };

    const unreadCount = notifications.filter(
        notification => !notification.isRead
    ).length;

    if (loading) {

        return (

            <div className="text-center py-20">

                <h1 className="text-4xl font-bold">
                    Loading Notifications...
                </h1>

            </div>

        );

    }

    return (

        <div className="max-w-5xl mx-auto">

            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-8">

                <div>

                    <h1 className="text-4xl font-bold">
                        Notifications
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Stay updated with your FoodFlow-AI activity.
                    </p>

                </div>

                {unreadCount > 0 && (

                    <button
                        onClick={handleReadAll}
                        className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg"
                    >
                        Mark All as Read
                    </button>

                )}

            </div>

            {notifications.length === 0 ? (

                <div className="bg-white rounded-xl shadow-lg p-12 text-center">

                    <h2 className="text-3xl font-bold">
                        No Notifications
                    </h2>

                    <p className="text-gray-500 mt-3">
                        You're all caught up.
                    </p>

                </div>

            ) : (

                <div className="space-y-4">

                    {notifications.map((notification) => (

                        <div
                            key={notification.id}
                            onClick={() =>
                                !notification.isRead &&
                                handleRead(notification.id)
                            }
                            className={`bg-white rounded-xl shadow-lg p-6 border-l-4 cursor-pointer transition hover:shadow-xl ${
                                notification.isRead
                                    ? "border-gray-300"
                                    : "border-orange-500"
                            }`}
                        >

                            <div className="flex justify-between items-start gap-6">

                                <div className="flex-1">

                                    <div className="flex items-center gap-3">

                                        <h2
                                            className={`text-xl font-bold ${
                                                notification.isRead
                                                    ? "text-gray-700"
                                                    : "text-black"
                                            }`}
                                        >
                                            {notification.title}
                                        </h2>

                                        {!notification.isRead && (

                                            <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-xs font-bold">
                                                NEW
                                            </span>

                                        )}

                                    </div>

                                    <p className="text-gray-600 mt-3">
                                        {notification.message}
                                    </p>

                                    <p className="text-sm text-gray-400 mt-4">
                                        {notification.createdAt
                                            ? new Date(
                                                notification.createdAt
                                            ).toLocaleString()
                                            : ""}
                                    </p>

                                </div>

                                {!notification.isRead && (

                                    <button
                                        onClick={(event) => {

                                            event.stopPropagation();

                                            handleRead(notification.id);

                                        }}
                                        className="bg-slate-700 hover:bg-slate-800 text-white px-4 py-2 rounded-lg"
                                    >
                                        Mark Read
                                    </button>

                                )}

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );

}

export default NotificationsPage;