import { useState } from "react";
import {
  Sprout,
  Beef,
  Egg,
  ShoppingBasket,
  Stethoscope,
  ShoppingCart,
  Wheat,
  CalendarDays,
  Clock,
  ArrowUpRight,
} from "lucide-react";

import DashboardSidebar from "../components/dashboard/DashboardSidebar";
import DashboardNavbar from "../components/dashboard/DashboardNavbar";

const stats = [
  {
    title: "Farming Projects",
    value: "4",
    subtitle: "Active projects",
    icon: Sprout,
    color: "bg-green-100 text-green-700",
  },
  {
    title: "Farm Purchases",
    value: "28",
    subtitle: "Items purchased",
    icon: ShoppingBasket,
    color: "bg-blue-100 text-blue-700",
  },
  {
    title: "Diseases & Treatments",
    value: "3",
    subtitle: "Records this month",
    icon: Stethoscope,
    color: "bg-orange-100 text-orange-700",
  },
  {
    title: "Sales Recorded",
    value: "12",
    subtitle: "Sales transactions",
    icon: ShoppingCart,
    color: "bg-purple-100 text-purple-700",
  },
];

const quickAccess = [
  {
    title: "Farm Purchases",
    description: "Record seeds, feed, equipment and supplies.",
    icon: ShoppingBasket,
    color: "bg-blue-100 text-blue-700",
  },
  {
    title: "Crop Production",
    description: "Manage planting and crop activities.",
    icon: Sprout,
    color: "bg-green-100 text-green-700",
  },
  {
    title: "Livestock & Poultry",
    description: "Manage animals, birds and production.",
    icon: Beef,
    color: "bg-orange-100 text-orange-700",
  },
  {
    title: "Diseases & Treatments",
    description: "Record diseases, medicines and treatments.",
    icon: Stethoscope,
    color: "bg-red-100 text-red-700",
  },
  {
    title: "Harvest Records",
    description: "Record harvested and produced quantities.",
    icon: Wheat,
    color: "bg-yellow-100 text-yellow-700",
  },
  {
    title: "Sales & Customers",
    description: "Record products sold and customer payments.",
    icon: ShoppingCart,
    color: "bg-purple-100 text-purple-700",
  },
];

const recentRecords = [
  {
    title: "Cabbage seedlings purchased",
    category: "Farm Purchase",
    date: "7 November 2026",
    details: "500 seedlings",
    icon: ShoppingBasket,
    color: "bg-blue-100 text-blue-700",
  },
  {
    title: "Broiler project started",
    category: "Poultry Production",
    date: "6 November 2026",
    details: "100 chicks",
    icon: Egg,
    color: "bg-orange-100 text-orange-700",
  },
  {
    title: "Cabbage pest treatment",
    category: "Disease & Treatment",
    date: "5 November 2026",
    details: "Pesticide applied",
    icon: Stethoscope,
    color: "bg-red-100 text-red-700",
  },
  {
    title: "Green beans sold",
    category: "Sales",
    date: "4 November 2026",
    details: "50 kg",
    icon: ShoppingCart,
    color: "bg-green-100 text-green-700",
  },
];

const upcomingActivities = [
  {
    title: "Apply fertiliser to cabbage",
    category: "Crop Production",
    date: "8 November",
    priority: "High",
  },
  {
    title: "Broiler vaccination",
    category: "Poultry",
    date: "9 November",
    priority: "High",
  },
  {
    title: "Inspect pig housing",
    category: "Livestock",
    date: "10 November",
    priority: "Medium",
  },
];

function StatCard({ stat }) {
  const Icon = stat.icon;

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF5EF] text-[#138447]">
        <Icon size={22} />
      </div>

      <p className="mt-5 text-sm font-medium text-[#718078]">{stat.title}</p>

      <h3 className="mt-1 text-2xl font-extrabold text-[#17251E]">
        {stat.value}
      </h3>

      <p className="mt-1 text-xs text-[#A0AAA4]">{stat.subtitle}</p>
    </div>
  );
}

function FarmDashboard() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("Dashboard");

  const handleNavigation = (item) => {
    setActiveItem(item);
  };

  return (
    <div className="min-h-screen bg-[#F8FAF8]">
      <DashboardSidebar
        activeItem={activeItem}
        onNavigate={handleNavigation}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <div className="min-h-screen lg:ml-[270px]">
        <DashboardNavbar
          farmerName="John Farmer"
          farmName="Green Valley Farm"
          notificationCount={3}
          onMenuClick={() => setMobileOpen(true)}
        />

        <main className="p-4 sm:p-6 lg:p-8">
          {/* PAGE HEADER */}
          <div className="mb-8">
            <p className="text-sm font-medium text-[#138447]">Welcome back!</p>

            <h1 className="mt-1 text-2xl font-extrabold text-[#17251E] sm:text-3xl">
              Farm Dashboard
            </h1>

            <p className="mt-2 text-sm text-[#718078]">
              Manage your farm records and monitor your farming activities.
            </p>
          </div>

          {/* OVERVIEW */}
          <section className="mb-9">
            <h2 className="mb-4 text-lg font-bold text-[#17251E]">
              Farm Overview
            </h2>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <StatCard key={stat.title} stat={stat} />
              ))}
            </div>
          </section>

          {/* QUICK ACCESS */}
          <section className="mb-9">
            <div className="mb-4">
              <h2 className="text-lg font-bold text-[#17251E]">
                Farm Management
              </h2>

              <p className="mt-1 text-sm text-[#718078]">
                Access your farm record-keeping sections.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {quickAccess.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.color}`}
                      >
                        <Icon size={22} />
                      </div>

                      <ArrowUpRight size={19} className="text-gray-400" />
                    </div>

                    <h3 className="mt-4 font-bold text-[#17251E]">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-[#718078]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* RECENT RECORDS AND UPCOMING ACTIVITIES */}
          <div className="grid gap-6 xl:grid-cols-2">
            {/* RECENT RECORDS */}
            <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-[#17251E]">
                    Recent Farm Records
                  </h2>

                  <p className="mt-1 text-sm text-[#718078]">
                    Latest records added to your farm.
                  </p>
                </div>

                <CalendarDays size={21} className="text-[#138447]" />
              </div>

              <div className="mt-6 divide-y divide-gray-100">
                {recentRecords.map((record) => {
                  const Icon = record.icon;

                  return (
                    <div
                      key={record.title}
                      className="flex items-center gap-3 py-4 first:pt-0 last:pb-0"
                    >
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${record.color}`}
                      >
                        <Icon size={20} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-semibold text-[#17251E]">
                          {record.title}
                        </h3>

                        <p className="mt-1 text-xs text-[#718078]">
                          {record.category}
                        </p>

                        <p className="mt-1 text-xs text-[#A0AAA4]">
                          {record.date}
                        </p>
                      </div>

                      <span className="text-right text-xs font-semibold text-[#526158]">
                        {record.details}
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* UPCOMING ACTIVITIES */}
            <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-[#17251E]">
                    Upcoming Activities
                  </h2>

                  <p className="mt-1 text-sm text-[#718078]">
                    Activities scheduled for your farm.
                  </p>
                </div>

                <CalendarDays size={21} className="text-[#138447]" />
              </div>

              <div className="mt-6 space-y-4">
                {upcomingActivities.map((activity) => (
                  <div
                    key={activity.title}
                    className="flex items-center gap-3 rounded-xl border border-gray-100 p-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAF5EF] text-[#138447]">
                      <Clock size={19} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-semibold text-[#17251E]">
                        {activity.title}
                      </h3>

                      <p className="mt-1 text-xs text-[#718078]">
                        {activity.category}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-xs font-bold text-[#526158]">
                        {activity.date}
                      </p>

                      <span
                        className={`mt-1 inline-block rounded-full px-2 py-1 text-[10px] font-bold ${activity.priority === "High" ? "bg-red-50 text-red-600" : "bg-yellow-50 text-yellow-700"}`}
                      >
                        {activity.priority}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <footer className="mt-10 border-t border-gray-200 py-5 text-center text-xs text-[#718078]">
            © {new Date().getFullYear()} BIGFREE AGRI PLATFORM. All rights
            reserved.
          </footer>
        </main>
      </div>
    </div>
  );
}

export default FarmDashboard;
