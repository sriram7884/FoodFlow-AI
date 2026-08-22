import { useState } from "react";

import HeroSection from "../../components/customer/HeroSection";
import CategoriesSection from "../../components/customer/CategoriesSection";
import RecommendedForYou from "../../components/customer/RecommendedForYou";
import FeaturedRestaurants from "../../components/customer/FeaturedRestaurants";

import { useAuth } from "../../context/AuthContext";

function HomePage() {

    const [search, setSearch] = useState("");

    const [selectedCategory, setSelectedCategory] = useState("");

    const { user } = useAuth();

    return (

        <div className="bg-slate-100">

            <HeroSection />

            {user?.role === "CUSTOMER" && (

                <RecommendedForYou />

            )}

            <CategoriesSection
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
            />

            <FeaturedRestaurants
                search={search}
                setSearch={setSearch}
                selectedCategory={selectedCategory}
            />

        </div>

    );

}

export default HomePage;