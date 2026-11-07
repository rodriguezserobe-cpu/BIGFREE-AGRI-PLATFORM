import { useState } from "react";
import {
  LayoutDashboard,
  Tractor,
  FolderKanban,
  ClipboardList,
  Wallet,
  ChartNoAxesCombined,
  Settings,
  X,
  Leaf,
  ChevronDown,
  CalendarDays,
  Bell,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Farm Management",
    icon: Tractor,
    children: ["All Farms", "Add New Farm"],
  },
  {
    name: "Project Management",
    icon: FolderKanban,
    children: ["All Projects", "Create New Project"],
  },
  {
    name: "Records",
    icon: ClipboardList,
    children: [
      "Purchases",
      "Activities & Operations",
      "Health & Treatments",
      "Production Records",
      "Inventory",
      "Sales & Customers",
    ],
  },
  {
    name: "Business Management",
    icon: Wallet,
    children: ["Financial Records", "Employees"],
  },
  {
    name: "Planning",
    icon: CalendarDays,
    children: ["Calendar & Tasks"],
  },
  {
    name: "Reports & Analytics",
    icon: ChartNoAxesCombined,
  },
  {
    name: "Notifications",
    icon: Bell,
  },
];

function DashboardSidebar({
  activeItem = "Dashboard",
  onNavigate,
  mobileOpen = false,
  onClose,
}) {
  const [expandedMenu, setExpandedMenu] = useState("Farm Management");

  const handleNavigation = (name) => {
    onNavigate?.(name);
    onClose?.();
  };

  const toggleMenu = (name) => {
    setExpandedMenu((current) => (current === name ? null : name));
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-[270px] flex-col bg-[#123A2B] text-white shadow-xl transition-transform duration-300 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* BRAND */}
        <div className="flex h-[85px] shrink-0 items-center justify-between border-b border-white/10 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#138447]">
              <Leaf size={24} />
            </div>

            <div>
              <h1 className="text-lg font-extrabold tracking-wide">BIGFREE</h1>
              <p className="text-[10px] font-semibold tracking-[2px] text-green-200">
                AGRI PLATFORM
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-white/70 hover:bg-white/10 lg:hidden"
          >
            <X size={21} />
          </button>
        </div>

        {/* MAIN MENU */}
        <div className="px-6 pb-3 pt-7">
          <p className="text-[10px] font-bold uppercase tracking-[2px] text-green-200/70">
            Main Menu
          </p>
        </div>

        {/* NAVIGATION */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-4 pb-5">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const hasChildren = Boolean(item.children);
            const isExpanded = expandedMenu === item.name;
            const isActive = activeItem === item.name;
            const childIsActive = item.children?.includes(activeItem);

            return (
              <div key={item.name}>
                <button
                  onClick={() =>
                    hasChildren
                      ? toggleMenu(item.name)
                      : handleNavigation(item.name)
                  }
                  className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-[13px] font-medium transition ${
                    isActive || childIsActive
                      ? "bg-white/10 text-white"
                      : "text-green-50/80 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon size={19} />
                    {item.name}
                  </span>

                  {hasChildren && (
                    <ChevronDown
                      size={16}
                      className={`transition-transform duration-200 ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </button>

                {hasChildren && isExpanded && (
                  <div className="ml-6 mt-1 space-y-1 border-l border-white/20 py-1 pl-4">
                    {item.children.map((child) => (
                      <button
                        key={child}
                        onClick={() => handleNavigation(child)}
                        className={`w-full rounded-lg px-3 py-2 text-left text-xs transition ${
                          activeItem === child
                            ? "bg-white font-bold text-[#138447]"
                            : "text-green-100/70 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        {child}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* BOTTOM MENU */}
        <div className="shrink-0 border-t border-white/10 px-4 py-4">
          <button
            onClick={() => handleNavigation("Settings")}
            className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-[13px] font-medium transition ${
              activeItem === "Settings"
                ? "bg-white text-[#138447]"
                : "text-green-50/80 hover:bg-white/10 hover:text-white"
            }`}
          >
            <Settings size={19} />
            Settings
          </button>

          <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3">
            <p className="text-xs font-bold text-white">BIGFREE AGRI</p>
            <p className="mt-1 text-[11px] leading-5 text-green-100/70">
              Your Entire Farm. Every Record. One Platform.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}

export default DashboardSidebar;
