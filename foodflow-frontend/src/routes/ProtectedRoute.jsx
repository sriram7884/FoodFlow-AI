import { Navigate, useLocation } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

const roleHome = {
    ADMIN: "/admin/dashboard",
    RESTAURANT_OWNER: "/restaurant/dashboard",
    DELIVERY_BOY: "/delivery/dashboard",
    CUSTOMER: "/"
};

function ProtectedRoute({
    children,
    allowedRoles = []
}) {

    const {
        user,
        isAuthenticated,
        loading
    } = useAuth();

    const location = useLocation();

    if (loading) {

        return (

            <div className="min-h-screen flex items-center justify-center">

                <h1 className="text-2xl font-bold">
                    Loading...
                </h1>

            </div>

        );

    }

    if (!isAuthenticated || !user) {

        return (
            <Navigate
                to="/login"
                state={{
                    from: location.pathname
                }}
                replace
            />
        );

    }

    if (
        allowedRoles.length > 0 &&
        !allowedRoles.includes(user.role)
    ) {

        return (
            <Navigate
                to={roleHome[user.role] || "/"}
                replace
            />
        );

    }

    return children;

}

export default ProtectedRoute;