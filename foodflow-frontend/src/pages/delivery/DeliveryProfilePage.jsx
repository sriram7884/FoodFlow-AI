import { useEffect, useState } from "react";

import api from "../../services/api";

function DeliveryProfilePage() {

    const [profile, setProfile] = useState(null);

    const [loading, setLoading] = useState(true);

    const loadProfile = async () => {

        try {

            setLoading(true);

            const response = await api.get("/user/profile");

            setProfile(response.data.data);

        } catch (error) {

            console.error(
                "Failed to load delivery profile",
                error
            );

            setProfile(null);

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        loadProfile();

    }, []);

    if (loading) {

        return (

            <div className="text-center py-20">

                <h1 className="text-4xl font-bold">
                    Loading Profile...
                </h1>

            </div>

        );

    }

    if (!profile) {

        return (

            <div className="text-center py-20">

                <h1 className="text-4xl font-bold">
                    Unable to load profile
                </h1>

                <button
                    onClick={loadProfile}
                    className="mt-6 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg"
                >
                    Try Again
                </button>

            </div>

        );

    }

    return (

        <div className="max-w-4xl mx-auto">

            <div className="mb-8">

                <h1 className="text-4xl font-bold">
                    Delivery Profile
                </h1>

                <p className="text-gray-500 mt-2">
                    Manage your delivery partner profile.
                </p>

            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8">

                <div className="flex items-center gap-6 border-b pb-8">

                    <div className="w-20 h-20 rounded-full bg-orange-100 flex items-center justify-center text-orange-500 text-3xl font-bold">
                        {profile.name
                            ? profile.name.charAt(0).toUpperCase()
                            : "D"}
                    </div>

                    <div>

                        <h2 className="text-3xl font-bold">
                            {profile.name}
                        </h2>

                        <p className="text-gray-500 mt-1">
                            Delivery Partner
                        </p>

                    </div>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">

                    <div>

                        <p className="text-gray-500">
                            Full Name
                        </p>

                        <p className="text-xl font-semibold mt-2">
                            {profile.name}
                        </p>

                    </div>

                    <div>

                        <p className="text-gray-500">
                            Email
                        </p>

                        <p className="text-xl font-semibold mt-2">
                            {profile.email}
                        </p>

                    </div>

                    <div>

                        <p className="text-gray-500">
                            Role
                        </p>

                        <span className="inline-block mt-2 bg-orange-100 text-orange-600 px-4 py-2 rounded-full font-semibold">
                            {profile.role}
                        </span>

                    </div>

                    <div>

                        <p className="text-gray-500">
                            Member Since
                        </p>

                        <p className="text-xl font-semibold mt-2">
                            {profile.createdAt
                                ? new Date(
                                    profile.createdAt
                                ).toLocaleDateString()
                                : "-"}
                        </p>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default DeliveryProfilePage;