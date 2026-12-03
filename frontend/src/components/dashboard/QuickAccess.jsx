import { useNavigate } from "react-router-dom";
import {
  Tractor,
  FolderKanban,
  ShoppingBasket,
  ClipboardList,
  Warehouse,
  ShoppingCart,
} from "lucide-react";

const shortcuts = [
  {
    title: "Manage Farms",
    description: "View and manage your farms",
    icon: Tractor,
    route: "/dashboard/farms",
  },
  {
    title: "Manage Projects",
    description: "View all farming projects",
    icon: FolderKanban,
    route: "/dashboard/projects",
  },
  {
    title: "Record Purchase",
    description: "Record farm purchases",
    icon: ShoppingBasket,
    route: "/dashboard/purchases",
  },
  {
    title: "Record Activity",
    description: "Record farm operations",
    icon: ClipboardList,
    route: "/dashboard/activities",
  },
  {
    title: "Manage Inventory",
    description: "Track your farm inventory",
    icon: Warehouse,
    route: "/dashboard/inventory",
  },
  {
    title: "Record Sale",
    description: "Manage sales and customers",
    icon: ShoppingCart,
    route: "/dashboard/sales",
  },
];

function QuickAccess() {
  const navigate = useNavigate();

  return (
    <section className="mt-8">
      <div className="mb-5">
        <h2 className="text-lg font-bold text-[#17251E]">Quick Access</h2>
        <p className="mt-1 text-sm text-[#718078]">
          Quickly access important farm management activities.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {shortcuts.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.title}
              onClick={() => navigate(item.route)}
              className="group flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 text-left shadow-sm transition hover:border-[#138447]/30 hover:shadow-md"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF5EF] text-[#138447] transition group-hover:bg-[#138447] group-hover:text-white">
                <Icon size={23} />
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#17251E]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-[#718078]">
                  {item.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default QuickAccess;
