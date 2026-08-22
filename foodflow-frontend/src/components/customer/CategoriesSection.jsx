import {
    FaPizzaSlice,
    FaHamburger,
    FaIceCream,
    FaCoffee,
    FaUtensils
} from "react-icons/fa";

function CategoriesSection({
    selectedCategory,
    setSelectedCategory
}) {

    const categories = [

        {
            name: "Pizza",
            icon: <FaPizzaSlice />
        },

        {
            name: "Burger",
            icon: <FaHamburger />
        },

        {
            name: "Desserts",
            icon: <FaIceCream />
        },

        {
            name: "Coffee",
            icon: <FaCoffee />
        },

        {
            name: "Biryani",
            icon: <FaUtensils />
        }

    ];

    const handleCategoryClick = (category) => {

        if (selectedCategory === category) {

            setSelectedCategory("");

        } else {

            setSelectedCategory(category);

        }

    };

    return (

        <section className="bg-white py-20">

            <div className="max-w-7xl mx-auto px-6">

                <h2 className="text-4xl font-bold text-center">
                    Popular Categories
                </h2>

                <p className="text-gray-500 text-center mt-3">
                    Discover your favorite food
                </p>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mt-12">

                    {categories.map((category) => {

                        const isSelected =
                            selectedCategory === category.name;

                        return (

                            <button
                                key={category.name}
                                onClick={() =>
                                    handleCategoryClick(
                                        category.name
                                    )
                                }
                                className={`rounded-2xl p-8 text-center transition duration-300 cursor-pointer ${
                                    isSelected
                                        ? "bg-orange-500 text-white shadow-xl -translate-y-2"
                                        : "bg-orange-50 text-gray-800 hover:shadow-xl hover:-translate-y-2"
                                }`}
                            >

                                <div
                                    className={`text-5xl flex justify-center ${
                                        isSelected
                                            ? "text-white"
                                            : "text-orange-500"
                                    }`}
                                >
                                    {category.icon}
                                </div>

                                <h3 className="mt-5 text-xl font-semibold">
                                    {category.name}
                                </h3>

                            </button>

                        );

                    })}

                </div>

                {selectedCategory && (

                    <div className="text-center mt-8">

                        <button
                            onClick={() => setSelectedCategory("")}
                            className="text-orange-500 font-semibold hover:underline"
                        >
                            Clear Category Filter
                        </button>

                    </div>

                )}

            </div>

        </section>

    );

}

export default CategoriesSection;