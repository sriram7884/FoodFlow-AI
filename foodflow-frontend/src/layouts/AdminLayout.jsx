import { Outlet } from "react-router-dom";

import AdminNavbar from "../components/admin/AdminNavbar";
import AdminSidebar from "../components/admin/AdminSidebar";

function AdminLayout() {

    return (

        <div className="min-h-screen bg-gray-100">

            <AdminNavbar />

            <div className="flex">

                <AdminSidebar />

                <main className="flex-1 p-8 overflow-auto">

                    <Outlet />

                </main>

            </div>

        </div>

    );

}

export default AdminLayout;