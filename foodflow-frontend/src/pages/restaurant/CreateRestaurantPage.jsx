import { useNavigate } from "react-router-dom";

import CreateRestaurantForm from "../../components/restaurant/CreateRestaurantForm";

import { createRestaurant } from "../../services/restaurantService";

function CreateRestaurantPage() {

    const navigate = useNavigate();

    const handleCreate = async (restaurant) => {

        try {

            await createRestaurant(restaurant);

            alert("Restaurant created successfully");

            navigate("/restaurant/dashboard");

        }

        catch (error) {

            console.error(error);

            alert("Unable to create restaurant");

        }

    };

    return (

        <div className="min-h-screen bg-slate-100 flex justify-center items-center">

            <div className="w-full max-w-3xl">

                <h1 className="text-5xl font-bold text-center mb-10">

                    Register Your Restaurant

                </h1>

                <CreateRestaurantForm
                    onSubmit={handleCreate}
                />

            </div>

        </div>

    );

}

export default CreateRestaurantPage;