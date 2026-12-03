import { Plus, Tractor } from "lucide-react";
import FarmCard from "./FarmCard";

function FarmList({
  farms,
  loading,
  error,
  searchTerm,
  setSearchTerm,
  onAddFarm,
  onViewFarm,
  onEditFarm,
  onDeleteFarm,
}) {
  const filteredFarms = farms.filter((farm) =>
    `${farm.name || ""} ${farm.location || ""}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase()),
  );

  return (
    <section>
      {/* HEADER */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#17251E]">All Farms</h1>

          <p className="mt-1 text-sm text-[#718078]">
            View and manage your registered farms.
          </p>
        </div>

        <button
          type="button"
          onClick={onAddFarm}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#138447] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0D6535]"
        >
          <Plus size={18} />
          Add New Farm
        </button>
      </div>

      {/* SEARCH */}
      <div className="mb-5">
        <input
          type="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search farms..."
          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#138447] sm:max-w-md"
        />
      </div>

      {/* LOADING */}
      {loading ? (
        <div className="rounded-2xl border border-gray-100 bg-white px-6 py-12 text-center shadow-sm">
          <p className="text-sm text-[#718078]">Loading your farms...</p>
        </div>
      ) : error ? (
        /* ERROR */
        <div className="rounded-2xl border border-red-100 bg-red-50 px-6 py-6 text-center">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      ) : filteredFarms.length === 0 ? (
        /* EMPTY STATE */
        <div className="rounded-2xl border border-gray-100 bg-white px-6 py-12 text-center shadow-sm">
          <Tractor className="mx-auto mb-4 text-[#138447]" size={40} />

          <h3 className="text-lg font-bold text-[#17251E]">No farms found</h3>

          <p className="mt-2 text-sm text-[#718078]">
            Add your first farm to start keeping farm records.
          </p>
        </div>
      ) : (
        /* FARM CARDS */
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredFarms.map((farm) => (
            <FarmCard
              key={farm._id}
              farm={farm}
              onView={onViewFarm}
              onEdit={onEditFarm}
              onDelete={onDeleteFarm}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default FarmList;
