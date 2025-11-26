import PrivateHeader from "../components/PrivateHeader";
import PrivateSidebar from "../components/PrivateSidebar";
import { Outlet } from "react-router-dom";

export default function PrivateLayout() {
  return (
    <div className="h-screen flex flex-col">
      <div className="fixed top-0 left-0 right-0 z-50">
        <PrivateHeader />
      </div>

      <div className="flex flex-1 pt-[70px]">
        <div className="fixed top-[70px] left-0 h-[calc(100vh-70px)] w-64">
          <PrivateSidebar />
        </div>

        <main className="ml-64 h-[calc(100vh-70px)] overflow-y-auto  w-full">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
