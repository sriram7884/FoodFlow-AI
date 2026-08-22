import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

function readAuthData() {

    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token || !role) {
        return null;
    }

    return {
        token,
        role
    };

}

export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const authData = readAuthData();

        setUser(authData);

        setLoading(false);

    }, []);

    const login = (token, role) => {

        localStorage.setItem("token", token);
        localStorage.setItem("role", role);

        setUser({
            token,
            role
        });

    };

    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("role");

        setUser(null);

    };

    return (

        <AuthContext.Provider
            value={{
                user,
                login,
                logout,
                isAuthenticated: Boolean(user?.token),
                loading
            }}
        >

            {children}

        </AuthContext.Provider>

    );

}

export function useAuth() {

    return useContext(AuthContext);

}