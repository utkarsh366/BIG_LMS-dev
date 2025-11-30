import React, { useState } from "react";
import PrivateHeader from "../components/PrivateHeader";
import PrivateSidebar from "../components/PrivateSidebar";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";

export default function PrivateLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="h-screen flex flex-col">
      <div className="fixed top-0 left-0 right-0 z-50">
        <PrivateHeader onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      </div>

      <div className="flex flex-1 pt-[70px]">
        <PrivateSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <main className="w-full lg:ml-64 h-[calc(100vh-70px)] overflow-y-auto">
          <Outlet />
          <Footer />
        </main>
      </div>
    </div>
  );
}
