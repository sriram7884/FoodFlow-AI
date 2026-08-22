import { useState } from "react";

function CreateRestaurantForm({ onSubmit }) {

    const [form, setForm] = useState({

        name: "",

        description: "",

        address: "",

        phone: "",

        imageUrl: ""

    });

    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = (e) => {

        e.preventDefault();

        onSubmit(form);

    };

    return (

        <form
            onSubmit={handleSubmit}
            className="bg-white rounded-xl shadow-lg p-8 space-y-5"
        >

            <input
                name="name"
                placeholder="Restaurant Name"
                value={form.name}
                onChange={handleChange}
                className="w-full border rounded-lg p-3"
                required
            />

            <textarea
                name="description"
                placeholder="Description"
                value={form.description}
                onChange={handleChange}
                className="w-full border rounded-lg p-3"
                required
            />

            <input
                name="address"
                placeholder="Address"
                value={form.address}
                onChange={handleChange}
                className="w-full border rounded-lg p-3"
                required
            />

            <input
                name="phone"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
                className="w-full border rounded-lg p-3"
                required
            />

            <input
                name="imageUrl"
                placeholder="Restaurant Image URL"
                value={form.imageUrl}
                onChange={handleChange}
                className="w-full border rounded-lg p-3"
                required
            />

            <button
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg"
            >
                Register Restaurant
            </button>

        </form>

    );

}

export default CreateRestaurantForm;