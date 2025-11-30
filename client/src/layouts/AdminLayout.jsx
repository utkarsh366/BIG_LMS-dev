import React, { useState } from "react";
import AdminHeader from "../components/AdminHeader";
import AdminSidebar from "../components/AdminSidebar";
import AdminFooter from "../components/AdminFooter";
import { Outlet } from "react-router-dom";

export default function AdminLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="h-screen flex flex-col">
            <div className="fixed top-0 left-0 right-0 z-50">
                <AdminHeader onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
            </div>

            <div className="flex flex-1 pt-[60px]">
                <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

                <main className="w-full lg:ml-64 h-[calc(100vh-60px)] overflow-y-auto">
                    <Outlet />
                    <AdminFooter />
                </main>
            </div>
        </div>
    );
}
