import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Sidebar } from "./Sidebar";

export function Layout() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-950 dark:bg-gray-950 dark:text-white">
      <Sidebar />
      <Navbar />
      <main className="surface-grid min-h-[calc(100vh-4rem)] overflow-x-hidden pb-24 lg:pl-72 lg:pb-0">
        <Outlet />
      </main>
    </div>
  );
}
