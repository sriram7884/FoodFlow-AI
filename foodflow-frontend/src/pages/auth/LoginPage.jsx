import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import Input from "../../components/common/Input";
import Button from "../../components/common/Button";

import api from "../../services/api";

import { useAuth } from "../../context/AuthContext";

function LoginPage() {

    const navigate = useNavigate();

    const { login } = useAuth();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {

        if (!email.trim() || !password.trim()) {

            alert("Please enter email and password");

            return;

        }

        try {

            setLoading(true);

            const response = await api.post("/auth/login", {

                email,

                password

            });

            const token = response.data.token;

            const role = response.data.role;

            login(token, role);

            if (role === "CUSTOMER") {

                navigate("/", {
                    replace: true
                });

            } else if (role === "RESTAURANT_OWNER") {

                navigate("/restaurant/dashboard", {
                    replace: true
                });

            } else if (role === "DELIVERY_BOY") {

                navigate("/delivery/dashboard", {
                    replace: true
                });

            } else if (role === "ADMIN") {

                navigate("/admin/dashboard", {
                    replace: true
                });

            } else {

                navigate("/", {
                    replace: true
                });

            }

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Invalid email or password"
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">

            <div className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-md">

                <h1 className="text-3xl font-bold text-center">

                    Welcome Back 👋

                </h1>

                <p className="text-gray-500 text-center mt-2">

                    Login to continue to FoodFlow-AI

                </p>

                <div className="mt-8 space-y-5">

                    <Input
                        label="Email"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <Input
                        label="Password"
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <Button
                        onClick={handleLogin}
                        disabled={loading}
                    >

                        {loading
                            ? "Logging In..."
                            : "Login"}

                    </Button>

                    <p className="text-center text-gray-600">

                        Don't have an account?{" "}

                        <Link
                            to="/register"
                            className="text-orange-500 font-semibold hover:underline"
                        >
                            Register
                        </Link>

                    </p>

                </div>

            </div>

        </div>

    );

}

export default LoginPage;