import { useEffect, useState } from "react";

import { getAllUsers } from "../../services/adminService";

function UsersPage() {

    const [users, setUsers] = useState([]);

    useEffect(() => {

        loadUsers();

    }, []);

    const loadUsers = async () => {

        try {

            const data = await getAllUsers();

            setUsers(data);

        } catch (error) {

            console.error(error);

        }

    };

    return (

        <div>

            <h1 className="text-4xl font-bold mb-8">

                Users

            </h1>

            <div className="space-y-5">

                {

                    users.map((user) => (

                        <div
                            key={user.id}
                            className="bg-white shadow rounded-xl p-6"
                        >

                            <h2 className="text-2xl font-bold">

                                {user.name}

                            </h2>

                            <p className="text-gray-600 mt-2">

                                {user.email}

                            </p>

                            <p className="mt-2">

                                <strong>Role :</strong>{" "}

                                <span
                                    className={
                                        user.role === "ADMIN"
                                            ? "text-red-600 font-bold"
                                            : user.role === "RESTAURANT_OWNER"
                                            ? "text-orange-500 font-bold"
                                            : "text-green-600 font-bold"
                                    }
                                >
                                    {user.role}
                                </span>

                            </p>

                        </div>

                    ))

                }

            </div>

        </div>

    );

}

export default UsersPage;