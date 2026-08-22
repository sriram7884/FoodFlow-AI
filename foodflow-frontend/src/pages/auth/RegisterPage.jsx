import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Input from "../../components/common/Input";
import Button from "../../components/common/Button";

import api from "../../services/api";

function RegisterPage() {

    const navigate = useNavigate();

    const [name, setName] = useState("");

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [role, setRole] = useState("CUSTOMER");

    const [loading, setLoading] = useState(false);

    const handleRegister = async () => {

        if (
            !name.trim() ||
            !email.trim() ||
            !password.trim()
        ) {

            alert("Please fill all fields");

            return;

        }

        try {

            setLoading(true);

            await api.post("/auth/register", {

                name,

                email,

                password,

                role

            });

            alert("Registration Successful");

            navigate("/login");

        } catch (error) {

            console.error(error);

            alert("Registration Failed");

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">

            <div className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-md">

                <h1 className="text-3xl font-bold text-center">

                    Create Account 🚀

                </h1>

                <p className="text-gray-500 text-center mt-2">

                    Join FoodFlow-AI today

                </p>

                <div className="mt-8 space-y-5">

                    <Input
                        label="Full Name"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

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

                    <div className="flex flex-col gap-2">

                        <label className="text-sm font-semibold text-slate-700">

                            Register As

                        </label>

                        <select
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
                        >

                            <option value="CUSTOMER">

                                Customer

                            </option>

                            <option value="RESTAURANT_OWNER">

                                Restaurant Owner

                            </option>

                        </select>

                    </div>

                    <Button
                        onClick={handleRegister}
                        disabled={loading}
                    >
                        {loading ? "Creating Account..." : "Register"}
                    </Button>

                    <p className="text-center text-gray-600">

                        Already have an account?{" "}

                        <Link
                            to="/login"
                            className="text-orange-500 font-semibold hover:underline"
                        >
                            Login
                        </Link>

                    </p>

                </div>

            </div>

        </div>

    );

}

export default RegisterPage;