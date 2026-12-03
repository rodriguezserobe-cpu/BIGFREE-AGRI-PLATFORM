import { useState, useEffect } from "react";
import { useOutletContext } from "react-router-dom";

import FarmList from "../components/dashboard/farms/FarmList";
import FarmForm from "../components/dashboard/farms/FarmForm";
import FarmDetails from "../components/dashboard/farms/FarmDetails";
import ProjectsPage from "../components/dashboard/projects/ProjectsPage";

import {
  ShoppingBasket,
  Stethoscope,
  ShoppingCart,
  CalendarDays,
  ArrowUpRight,
  FolderKanban,
  ClipboardList,
  Wallet,
} from "lucide-react";

import StatCard from "../components/dashboard/StatCard";
import QuickAccess from "../components/dashboard/QuickAccess";

const API_URL = "http://localhost:5000/api/farms";

const emptyFarmForm = {
  name: "",
  location: "",
  type: "Mixed Farming",
  size: "",
  sizeUnit: "hectares",
};

function FarmDashboard() {
  const { activeItem, setActiveItem } = useOutletContext();

  // FARM STATES
  const [farms, setFarms] = useState([]);
  const [loadingFarms, setLoadingFarms] = useState(true);
  const [savingFarm, setSavingFarm] = useState(false);
  const [farmError, setFarmError] = useState("");
  const [selectedFarm, setSelectedFarm] = useState(null);
  const [editingFarmId, setEditingFarmId] = useState(null);

  const [farmForm, setFarmForm] = useState(emptyFarmForm);

  const [searchTerm, setSearchTerm] = useState("");

  // LOAD FARMS FROM MONGODB
  useEffect(() => {
    const loadFarms = async () => {
      const token = localStorage.getItem("bigfree_token");

      if (!token) {
        setFarmError("Please log in to view your farms.");
        setLoadingFarms(false);
        return;
      }

      try {
        const response = await fetch(API_URL, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load farms.");
        }

        setFarms(data.farms || []);
        setFarmError("");
      } catch (error) {
        setFarmError(error.message || "Unable to connect to the server.");
      } finally {
        setLoadingFarms(false);
      }
    };

    loadFarms();
  }, []);

  // RESET FARM FORM
  const resetFarmForm = () => {
    setFarmForm(emptyFarmForm);
    setEditingFarmId(null);
  };

  // OPEN EDIT FARM FORM
  const handleEditFarm = (farm) => {
    setFarmError("");

    setEditingFarmId(farm._id);

    setFarmForm({
      name: farm.name || "",
      location: farm.location || "",
      type: farm.type || "Mixed Farming",
      size: farm.size !== undefined ? String(farm.size) : "",
      sizeUnit: farm.sizeUnit || "hectares",
    });

    setActiveItem("Edit Farm");
  };

  // DELETE FARM FROM MONGODB
  const handleDeleteFarm = async (farm) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${farm.name}"? This action cannot be undone.`,
    );

    if (!confirmed) {
      return;
    }

    setFarmError("");

    const token = localStorage.getItem("bigfree_token");

    if (!token) {
      setFarmError("Please log in before deleting a farm.");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${farm._id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete farm.");
      }

      setFarms((previousFarms) =>
        previousFarms.filter((item) => item._id !== farm._id),
      );

      if (selectedFarm?._id === farm._id) {
        setSelectedFarm(null);
        setActiveItem("All Farms");
      }
    } catch (error) {
      setFarmError(error.message || "Unable to delete farm.");
    }
  };

  // DASHBOARD DATA
  const stats = [
    {
      title: "Farming Projects",
      value: "4",
      description: "Active projects",
      icon: FolderKanban,
      color: "bg-[#EAF5EF] text-[#138447]",
    },
    {
      title: "Farm Purchases",
      value: "28",
      description: "Items purchased",
      icon: ShoppingBasket,
      color: "bg-[#FFF4DF] text-[#D99A19]",
    },
    {
      title: "Health & Treatments",
      value: "3",
      description: "Records this month",
      icon: Stethoscope,
      color: "bg-[#FCECEC] text-[#D9534F]",
    },
    {
      title: "Sales Recorded",
      value: "12",
      description: "Sales transactions",
      icon: ShoppingCart,
      color: "bg-[#EAF0FF] text-[#4169C1]",
    },
  ];

  const recentRecords = [
    {
      title: "Farm supplies purchased",
      description: "Fertiliser and farming supplies",
      date: "Today",
      icon: ShoppingBasket,
      color: "bg-[#EAF5EF] text-[#138447]",
    },
    {
      title: "Project activity recorded",
      description: "Farm operations updated",
      date: "Yesterday",
      icon: ClipboardList,
      color: "bg-[#FFF4DF] text-[#D99A19]",
    },
    {
      title: "Treatment recorded",
      description: "Livestock health record",
      date: "Yesterday",
      icon: Stethoscope,
      color: "bg-[#FCECEC] text-[#D9534F]",
    },
    {
      title: "Product sold",
      description: "Sales transaction recorded",
      date: "2 days ago",
      icon: ShoppingCart,
      color: "bg-[#EAF0FF] text-[#4169C1]",
    },
  ];

  const upcomingActivities = [
    {
      title: "Review project progress",
      description: "Check the progress of active projects",
      date: "Tomorrow",
      icon: FolderKanban,
    },
    {
      title: "Check farm inventory",
      description: "Review available farming supplies",
      date: "In 2 days",
      icon: ShoppingBasket,
    },
    {
      title: "Review farm expenses",
      description: "Check recorded purchases and expenses",
      date: "In 3 days",
      icon: Wallet,
    },
  ];

  // SAVE OR UPDATE FARM IN MONGODB
  const handleFarmSubmit = async (e) => {
    e.preventDefault();

    setFarmError("");

    if (
      !farmForm.name.trim() ||
      !farmForm.location.trim() ||
      farmForm.size === "" ||
      Number(farmForm.size) < 0 ||
      !Number.isFinite(Number(farmForm.size))
    ) {
      setFarmError("Please enter valid farm details and farm size.");
      return;
    }

    const token = localStorage.getItem("bigfree_token");

    if (!token) {
      setFarmError("Please log in before saving a farm.");
      return;
    }

    setSavingFarm(true);

    const isEditing = Boolean(editingFarmId);

    try {
      const response = await fetch(
        isEditing ? `${API_URL}/${editingFarmId}` : API_URL,
        {
          method: isEditing ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name: farmForm.name.trim(),
            location: farmForm.location.trim(),
            type: farmForm.type,
            size: Number(farmForm.size),
            sizeUnit: farmForm.sizeUnit,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            (isEditing ? "Unable to update farm." : "Unable to save farm."),
        );
      }

      if (isEditing) {
        setFarms((previousFarms) =>
          previousFarms.map((farm) =>
            farm._id === editingFarmId ? data.farm : farm,
          ),
        );
      } else {
        setFarms((previousFarms) => [...previousFarms, data.farm]);
      }

      resetFarmForm();
      setActiveItem("All Farms");
    } catch (error) {
      setFarmError(
        error.message ||
          (isEditing ? "Unable to update farm." : "Unable to save farm."),
      );
    } finally {
      setSavingFarm(false);
    }
  };

  // DASHBOARD OVERVIEW
  const renderDashboard = () => (
    <>
      <section>
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#17251E]">Farm Overview</h1>
          <p className="mt-1 text-sm text-[#718078]">
            Here's an overview of your farming business.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </div>
      </section>

      <QuickAccess />

      <section className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-[#17251E]">
                Recent Records
              </h2>
              <p className="mt-1 text-sm text-[#718078]">
                Your latest farm activities and transactions.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setActiveItem("Production Records")}
              className="flex items-center gap-1 text-sm font-semibold text-[#138447] hover:text-[#0D6535]"
            >
              View all <ArrowUpRight size={16} />
            </button>
          </div>

          <div className="space-y-4">
            {recentRecords.map((record) => {
              const Icon = record.icon;

              return (
                <div
                  key={record.title}
                  className="flex items-center justify-between gap-3 border-b border-gray-100 pb-4 last:border-0 last:pb-0"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${record.color}`}
                    >
                      <Icon size={20} />
                    </div>

                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-semibold text-[#17251E]">
                        {record.title}
                      </h3>
                      <p className="mt-1 truncate text-xs text-[#718078]">
                        {record.description}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 text-xs text-[#8A968F]">
                    {record.date}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="mb-5">
            <h2 className="text-lg font-bold text-[#17251E]">
              Upcoming Activities
            </h2>
            <p className="mt-1 text-sm text-[#718078]">
              Activities you may need to review.
            </p>
          </div>

          <div className="space-y-4">
            {upcomingActivities.map((activity) => {
              const Icon = activity.icon;

              return (
                <div
                  key={activity.title}
                  className="flex items-center justify-between gap-3 border-b border-gray-100 pb-4 last:border-0 last:pb-0"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF5EF] text-[#138447]">
                      <Icon size={20} />
                    </div>

                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-semibold text-[#17251E]">
                        {activity.title}
                      </h3>
                      <p className="mt-1 truncate text-xs text-[#718078]">
                        {activity.description}
                      </p>
                    </div>
                  </div>

                  <span className="flex shrink-0 items-center gap-1 text-xs text-[#718078]">
                    <CalendarDays size={14} />
                    {activity.date}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );

  // PAGE NAVIGATION
  const renderPage = () => {
    switch (activeItem) {
      case "Dashboard":
        return renderDashboard();

      // FARMS
      case "All Farms":
        return (
          <FarmList
            farms={farms}
            loading={loadingFarms}
            error={farmError}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            onAddFarm={() => {
              resetFarmForm();
              setFarmError("");
              setActiveItem("Add New Farm");
            }}
            onViewFarm={(farm) => {
              setSelectedFarm(farm);
              setActiveItem("Farm Details");
            }}
            onEditFarm={handleEditFarm}
            onDeleteFarm={handleDeleteFarm}
          />
        );

      case "Farm Details":
        return (
          <FarmDetails
            farm={selectedFarm}
            onBack={() => setActiveItem("All Farms")}
            onCreateProject={() => setActiveItem("Create New Project")}
          />
        );

      case "Add New Farm":
        return (
          <FarmForm
            farmForm={farmForm}
            setFarmForm={setFarmForm}
            onSubmit={handleFarmSubmit}
            onCancel={() => {
              resetFarmForm();
              setFarmError("");
              setActiveItem("All Farms");
            }}
            saving={savingFarm}
            error={farmError}
            isEditing={false}
          />
        );

      case "Edit Farm":
        return (
          <FarmForm
            farmForm={farmForm}
            setFarmForm={setFarmForm}
            onSubmit={handleFarmSubmit}
            onCancel={() => {
              resetFarmForm();
              setFarmError("");
              setActiveItem("All Farms");
            }}
            saving={savingFarm}
            error={farmError}
            isEditing={true}
          />
        );

      // PROJECTS
      case "All Projects":
        return <ProjectsPage mode="all" />;

      case "Create New Project":
        return (
          <ProjectsPage mode="create" initialFarmId={selectedFarm?._id || ""} />
        );

      // FARM OPERATIONS
      case "All Activities":
      case "Add Activity":
      case "All Treatments":
      case "Add Treatment":
      case "Production Records":
      case "Add Production":
        return renderPlaceholder(activeItem);

      // STOCK MANAGEMENT
      case "All Purchases":
      case "Add Purchase":
      case "Inventory":
      case "Stock Movements":
        return renderPlaceholder(activeItem);

      // SALES & MARKETING
      case "All Sales":
      case "Add Sale":
      case "All Customers":
      case "Add Customer":
        return renderPlaceholder(activeItem);

      // PEOPLE
      case "All Suppliers":
      case "Add Supplier":
      case "All Employees":
      case "Add Employee":
        return renderPlaceholder(activeItem);

      // FINANCES
      case "All Expenses":
      case "Add Expense":
      case "All Income":
      case "Add Income":
      case "Assets & Equipment":
      case "Loans & Debts":
        return renderPlaceholder(activeItem);

      // REPORTS & SETTINGS
      case "Reports & Analytics":
        return renderPlaceholder("Reports & Analytics");

      case "Settings":
        return renderPlaceholder("Settings");
      default:
        return renderDashboard();
    }
  };

  // PLACEHOLDER PAGES
  const renderPlaceholder = (title) => (
    <section className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#EAF5EF] text-[#138447]">
        <ClipboardList size={27} />
      </div>

      <h1 className="text-2xl font-bold text-[#17251E]">{title}</h1>

      <p className="mt-2 text-sm text-[#718078]">
        This section will allow you to manage and keep records for your farm.
      </p>
    </section>
  );

  return (
    <div className="min-h-screen w-full min-w-0 overflow-x-clip">
      {renderPage()}
    </div>
  );
}

export default FarmDashboard;
