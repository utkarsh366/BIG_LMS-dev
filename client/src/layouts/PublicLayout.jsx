import PublicHeader from "../components/PublicHeader";
import PublicFooter from "../components/PublicFooter";
import { Outlet } from "react-router-dom";

export default function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader />

      <main className="flex-grow">
        <Outlet />
      </main>

      <PublicFooter />
    </div>
  );
}
