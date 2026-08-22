import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    getMyRestaurant,
    getCategories,
    createMenuItem
} from "../../services/restaurantService";

function AddMenuItemPage() {

    const navigate = useNavigate();

    const [categories, setCategories] = useState([]);

    const [categoryId, setCategoryId] = useState("");

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        imageUrl: ""
    });

    useEffect(() => {

        loadCategories();

    }, []);

    const loadCategories = async () => {

        try {

            const restaurant = await getMyRestaurant();

            const data = await getCategories(restaurant.id);

            setCategories(data);

            if (data.length > 0) {

                setCategoryId(data[0].id);

            }

        } catch (error) {

            console.error(error);

        }

    };

    const handleChange = (event) => {

        setFormData({

            ...formData,

            [event.target.name]: event.target.value

        });

    };

    const handleSubmit = async (event) => {

        event.preventDefault();

        try {

            await createMenuItem(categoryId, {

                name: formData.name,

                description: formData.description,

                price: Number(formData.price),

                imageUrl: formData.imageUrl

            });

            alert("Menu Item Created Successfully");

            navigate("/restaurant/menu");

        } catch (error) {

            console.error(error);

            alert("Unable to create menu item");

        }

    };

    return (

        <div className="max-w-3xl">

            <h1 className="text-4xl font-bold mb-8">

                Add Menu Item

            </h1>

            <form
                onSubmit={handleSubmit}
                className="bg-white shadow-lg rounded-xl p-8 space-y-6"
            >

                <div>

                    <label className="font-semibold block mb-2">

                        Category

                    </label>

                    <select
                        value={categoryId}
                        onChange={(e) => setCategoryId(e.target.value)}
                        className="w-full border rounded-lg px-4 py-3"
                    >

                        {

                            categories.map((category) => (

                                <option
                                    key={category.id}
                                    value={category.id}
                                >
                                    {category.name}
                                </option>

                            ))

                        }

                    </select>

                </div>

                <div>

                    <label className="font-semibold block mb-2">

                        Item Name

                    </label>

                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full border rounded-lg px-4 py-3"
                        required
                    />

                </div>

                <div>

                    <label className="font-semibold block mb-2">

                        Description

                    </label>

                    <textarea
                        name="description"
                        rows="4"
                        value={formData.description}
                        onChange={handleChange}
                        className="w-full border rounded-lg px-4 py-3"
                        required
                    />

                </div>

                <div>

                    <label className="font-semibold block mb-2">

                        Price

                    </label>

                    <input
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        className="w-full border rounded-lg px-4 py-3"
                        required
                    />

                </div>

                <div>

                    <label className="font-semibold block mb-2">

                        Image URL

                    </label>

                    <input
                        type="text"
                        name="imageUrl"
                        value={formData.imageUrl}
                        onChange={handleChange}
                        className="w-full border rounded-lg px-4 py-3"
                    />

                </div>

                <button
                    type="submit"
                    className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg"
                >
                    Create Menu Item
                </button>

            </form>

        </div>

    );

}

export default AddMenuItemPage;