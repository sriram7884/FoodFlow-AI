import { Outlet } from "react-router-dom";

import RestaurantNavbar from "../components/restaurant/RestaurantNavbar";
import RestaurantSidebar from "../components/restaurant/RestaurantSidebar";

function RestaurantLayout() {

    return (

        <div className="min-h-screen bg-gray-100">

            <RestaurantNavbar />

            <div className="flex">

                <RestaurantSidebar />

                <main className="flex-1 p-8">

                    <Outlet />

                </main>

            </div>

        </div>

    );

}

export default RestaurantLayout;