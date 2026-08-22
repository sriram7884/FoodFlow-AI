import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    getMyRestaurant,
    getCategories,
    getMenuItems,
    deleteMenuItem,
    updateAvailability
} from "../../services/restaurantService";

function MenuItemsPage() {

    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("");
    const [menuItems, setMenuItems] = useState([]);

    useEffect(() => {

        loadCategories();

    }, []);

    const loadCategories = async () => {

        try {

            const restaurant = await getMyRestaurant();

            const data = await getCategories(restaurant.id);

            setCategories(data);

            if (data.length > 0) {

                setSelectedCategory(data[0].id);

                loadMenuItems(data[0].id);

            }

        } catch (error) {

            console.error(error);

        }

    };

    const loadMenuItems = async (categoryId) => {

        try {

            const data = await getMenuItems(categoryId);

            setMenuItems(data);

        } catch (error) {

            console.error(error);

        }

    };

    const handleCategoryChange = (event) => {

        const id = event.target.value;

        setSelectedCategory(id);

        loadMenuItems(id);

    };

    const handleDelete = async (id) => {

        if (!window.confirm("Delete menu item?")) {

            return;

        }

        try {

            await deleteMenuItem(id);

            loadMenuItems(selectedCategory);

        } catch (error) {

            console.error(error);

        }

    };

    const handleAvailability = async (item) => {

        try {

            await updateAvailability(
                item.id,
                !item.available
            );

            loadMenuItems(selectedCategory);

        } catch (error) {

            console.error(error);

        }

    };

    return (

        <div>

            <div className="flex justify-between items-center mb-8">

                <h1 className="text-4xl font-bold">

                    Menu Items

                </h1>

                <Link
                    to="/restaurant/menu/add"
                    className="bg-orange-500 text-white px-6 py-3 rounded-lg"
                >
                    Add Item
                </Link>

            </div>

            <select
                value={selectedCategory}
                onChange={handleCategoryChange}
                className="border rounded-lg px-4 py-3 mb-8"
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

            <div className="space-y-5">

                {

                    menuItems.map((item) => (

                        <div
                            key={item.id}
                            className="bg-white rounded-xl shadow p-6 flex justify-between items-center"
                        >

                            <div>

                                <h2 className="text-2xl font-bold">

                                    {item.name}

                                </h2>

                                <p className="text-gray-500">

                                    {item.description}

                                </p>

                                <p className="font-semibold text-orange-500 mt-2">

                                    ₹ {item.price}

                                </p>

                            </div>

                            <div className="flex gap-3">

                                <button
                                    onClick={() => handleAvailability(item)}
                                    className="bg-blue-500 text-white px-4 py-2 rounded-lg"
                                >
                                    Toggle
                                </button>

                                <button
                                    onClick={() => handleDelete(item.id)}
                                    className="bg-red-500 text-white px-4 py-2 rounded-lg"
                                >
                                    Delete
                                </button>

                            </div>

                        </div>

                    ))

                }

            </div>

        </div>

    );

}

export default MenuItemsPage;