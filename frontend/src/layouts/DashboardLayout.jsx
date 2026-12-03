import { useState } from "react";
import { Outlet } from "react-router-dom";
import DashboardSidebar from "../components/dashboard/DashboardSidebar";
import DashboardNavbar from "../components/dashboard/DashboardNavbar";

function DashboardLayout() {
  const [activeItem, setActiveItem] = useState("Dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#F8FAF8]">
      <DashboardSidebar
        activeItem={activeItem}
        onNavigate={setActiveItem}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <DashboardNavbar
        farmerName="Farmer"
        farmName="My Farm"
        notificationCount={3}
        onMenuClick={() => setMobileOpen(true)}
        onSearch={setSearchQuery}
      />

      <main className="min-h-screen w-full px-5 pb-8 pt-28 lg:ml-[270px] lg:w-[calc(100%-270px)] lg:px-8">
        <Outlet context={{ activeItem, setActiveItem, searchQuery }} />
      </main>
    </div>
  );
}

export default DashboardLayout;
