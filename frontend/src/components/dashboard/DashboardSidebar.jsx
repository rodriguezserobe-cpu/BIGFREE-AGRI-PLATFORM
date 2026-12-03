import { useState } from "react";
import {
  LayoutDashboard,
  Tractor,
  FolderKanban,
  ClipboardList,
  Stethoscope,
  Sprout,
  Package,
  ShoppingBasket,
  ShoppingCart,
  Users,
  UserRound,
  Wallet,
  Building2,
  HandCoins,
  ChartNoAxesCombined,
  Settings,
  X,
  Leaf,
  ChevronDown,
} from "lucide-react";

const menuItems = [
  {
    section: "OVERVIEW",
    items: [
      { name: "Dashboard", icon: LayoutDashboard },
      {
        name: "My Farm",
        icon: Tractor,
        children: ["All Farms", "Add New Farm"],
      },
      {
        name: "Projects",
        icon: FolderKanban,
        children: ["All Projects", "Create New Project"],
      },
    ],
  },
  {
    section: "FARM OPERATIONS",
    items: [
      {
        name: "Activities",
        icon: ClipboardList,
        children: ["All Activities", "Add Activity"],
      },
      {
        name: "Treatments",
        icon: Stethoscope,
        children: ["All Treatments", "Add Treatment"],
      },
      {
        name: "Production",
        icon: Sprout,
        children: ["Production Records", "Add Production"],
      },
    ],
  },
  {
    section: "STOCK MANAGEMENT",
    items: [
      {
        name: "Purchases",
        icon: ShoppingBasket,
        children: ["All Purchases", "Add Purchase"],
      },
      {
        name: "Inventory / Stock",
        icon: Package,
        children: ["Inventory", "Stock Movements"],
      },
    ],
  },
  {
    section: "SALES & MARKETING",
    items: [
      {
        name: "Sales",
        icon: ShoppingCart,
        children: ["All Sales", "Add Sale"],
      },
      {
        name: "Customers",
        icon: Users,
        children: ["All Customers", "Add Customer"],
      },
    ],
  },
  {
    section: "PEOPLE",
    items: [
      {
        name: "Suppliers",
        icon: Users,
        children: ["All Suppliers", "Add Supplier"],
      },
      {
        name: "Employees & Labour",
        icon: UserRound,
        children: ["All Employees", "Add Employee"],
      },
    ],
  },
  {
    section: "FINANCES",
    items: [
      {
        name: "Expenses",
        icon: Wallet,
        children: ["All Expenses", "Add Expense"],
      },
      {
        name: "Income",
        icon: HandCoins,
        children: ["All Income", "Add Income"],
      },
      {
        name: "Assets & Equipment",
        icon: Building2,
      },
      {
        name: "Loans & Debts",
        icon: HandCoins,
      },
    ],
  },
  {
    section: "REPORTS & SETTINGS",
    items: [
      {
        name: "Reports",
        icon: ChartNoAxesCombined,
        children: ["Reports & Analytics"],
      },
      {
        name: "Settings",
        icon: Settings,
      },
    ],
  },
];

function DashboardSidebar({
  activeItem = "Dashboard",
  onNavigate,
  mobileOpen = false,
  onClose,
}) {
  const [expandedMenu, setExpandedMenu] = useState("My Farm");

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
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="rounded-lg p-2 text-white/70 hover:bg-white/10 lg:hidden"
          >
            <X size={21} />
          </button>
        </div>

        {/* MENU LABEL */}
        <div className="px-6 pb-3 pt-6">
          <p className="text-[10px] font-bold uppercase tracking-[2px] text-green-200/70">
            Farm Record-keeping
          </p>
        </div>

        {/* NAVIGATION */}
        <nav className="flex-1 space-y-5 overflow-y-auto px-4 pb-5">
          {menuItems.map((group) => (
            <div key={group.section}>
              <p className="mb-2 px-4 text-[10px] font-bold uppercase tracking-[1.5px] text-green-200/60">
                {group.section}
              </p>

              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const hasChildren = Boolean(item.children);
                  const isExpanded = expandedMenu === item.name;
                  const isActive = activeItem === item.name;
                  const childIsActive = item.children?.includes(activeItem);

                  return (
                    <div key={item.name}>
                      <button
                        type="button"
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
                              type="button"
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
              </div>
            </div>
          ))}
        </nav>

        {/* BOTTOM BRANDING */}
        <div className="shrink-0 border-t border-white/10 px-4 py-4">
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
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
