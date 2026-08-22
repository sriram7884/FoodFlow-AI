import { Outlet } from "react-router-dom";

import DeliveryNavbar from "../components/delivery/DeliveryNavbar";
import DeliverySidebar from "../components/delivery/DeliverySidebar";

function DeliveryLayout() {

    return (

        <div className="min-h-screen bg-gray-100">

            <DeliveryNavbar />

            <div className="flex">

                <DeliverySidebar />

                <main className="flex-1 p-8 overflow-auto">

                    <Outlet />

                </main>

            </div>

        </div>

    );

}

export default DeliveryLayout;