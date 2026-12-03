import {
  LayoutDashboard,
  Sprout,
  Tractor,
  Wheat,
  ShoppingCart,
  Wallet,
  Package,
  Users,
  Settings,
  Bell,
  Search,
  Menu,
  Plus,
  ChevronDown,
  Leaf,
} from "lucide-react";

export default function Dashboard() {
  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, active: true },
    { name: "My Farms", icon: Sprout },
    { name: "Projects", icon: Tractor },
    { name: "Production", icon: Wheat },
    { name: "Harvests", icon: Leaf },
    { name: "Sales", icon: ShoppingCart },
    { name: "Expenses", icon: Wallet },
    { name: "Inventory", icon: Package },
    { name: "Buyers", icon: Users },
  ];

  const statistics = [
    {
      title: "Total Farms",
      value: "0",
      description: "Registered farms",
      icon: Sprout,
    },
    {
      title: "Active Projects",
      value: "0",
      description: "Ongoing projects",
      icon: Tractor,
    },
    {
      title: "Total Harvests",
      value: "0",
      description: "Recorded harvests",
      icon: Wheat,
    },
    {
      title: "Total Sales",
      value: "M 0.00",
      description: "Recorded revenue",
      icon: ShoppingCart,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* SIDEBAR */}
      <aside className="hidden lg:flex w-64 bg-[#123A2B] text-white flex-col">
        <div className="h-20 flex items-center gap-3 px-6 border-b border-white/10">
          <div className="bg-white/10 p-2 rounded-xl">
            <Sprout size={27} className="text-green-300" />
          </div>

          <div>
            <h1 className="font-bold text-lg">BigFree</h1>
            <p className="text-xs text-green-200">Agri Platform</p>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          <p className="text-xs uppercase tracking-wider text-green-300 px-3 mb-4">
            Main Menu
          </p>

          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition ${
                  item.active
                    ? "bg-green-600 text-white"
                    : "text-green-100 hover:bg-white/10"
                }`}
              >
                <Icon size={19} />
                {item.name}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-green-100 hover:bg-white/10">
            <Settings size={19} />
            Settings
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div className="flex-1 min-w-0">
        {/* TOP NAVBAR */}
        <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-5 md:px-8">
          <div className="flex items-center gap-3">
            <button className="lg:hidden text-gray-600">
              <Menu size={25} />
            </button>

            <div>
              <h2 className="text-xl font-bold text-gray-800">Dashboard</h2>
              <p className="text-sm text-gray-500 hidden sm:block">
                Manage your farming business
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 md:gap-5">
            <button className="hidden sm:flex items-center bg-gray-100 rounded-xl px-4 py-2 gap-2 text-sm text-gray-500">
              <Search size={17} />
              Search...
            </button>

            <button className="relative text-gray-600">
              <Bell size={21} />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold">
                F
              </div>

              <div className="hidden md:block">
                <p className="text-sm font-semibold text-gray-800">Farmer</p>
                <p className="text-xs text-gray-500">Farm Owner</p>
              </div>

              <ChevronDown
                size={17}
                className="text-gray-500 hidden md:block"
              />
            </div>
          </div>
        </header>

        {/* DASHBOARD BODY */}
        <main className="p-5 md:p-8 max-w-7xl mx-auto">
          {/* WELCOME */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
                Welcome to BigFree Agri 👋
              </h1>

              <p className="text-gray-500 mt-2">
                Here's an overview of your farming business.
              </p>
            </div>

            <button className="flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 text-white px-5 py-3 rounded-xl font-medium transition">
              <Plus size={19} />
              Add New Farm
            </button>
          </div>

          {/* STATISTICS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
            {statistics.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <p className="text-sm text-gray-500">{stat.title}</p>

                      <h3 className="text-2xl font-bold text-gray-800 mt-2">
                        {stat.value}
                      </h3>
                    </div>

                    <div className="bg-green-50 text-green-700 p-3 rounded-xl">
                      <Icon size={23} />
                    </div>
                  </div>

                  <p className="text-xs text-gray-400">{stat.description}</p>
                </div>
              );
            })}
          </div>

          {/* CONTENT SECTIONS */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* FARM OVERVIEW */}
            <div className="xl:col-span-2 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-800">My Farms</h3>

                  <p className="text-sm text-gray-500 mt-1">
                    Your registered farming operations
                  </p>
                </div>

                <button className="text-sm font-semibold text-green-700">
                  View All
                </button>
              </div>

              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto bg-green-50 rounded-2xl flex items-center justify-center text-green-700 mb-4">
                  <Sprout size={32} />
                </div>

                <h4 className="font-semibold text-gray-800">
                  No farms registered yet
                </h4>

                <p className="text-sm text-gray-500 mt-2">
                  Start by registering your first farm.
                </p>

                <button className="mt-5 bg-green-700 hover:bg-green-800 text-white px-5 py-2.5 rounded-xl text-sm font-medium">
                  Add Your First Farm
                </button>
              </div>
            </div>

            {/* QUICK ACTIONS */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h3 className="text-lg font-bold text-gray-800 mb-2">
                Quick Actions
              </h3>

              <p className="text-sm text-gray-500 mb-6">
                Manage your farm activities
              </p>

              <div className="space-y-3">
                {[
                  { label: "Register a Farm", icon: Sprout },
                  { label: "Create a Project", icon: Tractor },
                  { label: "Record Production", icon: Wheat },
                  { label: "Record a Sale", icon: ShoppingCart },
                  { label: "Add an Expense", icon: Wallet },
                ].map((action) => {
                  const Icon = action.icon;

                  return (
                    <button
                      key={action.label}
                      className="w-full flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:bg-green-50 hover:border-green-200 transition text-left"
                    >
                      <div className="bg-green-50 text-green-700 p-2 rounded-lg">
                        <Icon size={19} />
                      </div>

                      <span className="text-sm font-medium text-gray-700">
                        {action.label}
                      </span>

                      <Plus size={17} className="ml-auto text-gray-400" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
