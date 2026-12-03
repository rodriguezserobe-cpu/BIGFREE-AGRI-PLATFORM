import {
  ArrowLeft,
  MapPin,
  Tractor,
  Ruler,
  FolderKanban,
  Plus,
} from "lucide-react";

function FarmDetails({ farm, onBack, onCreateProject }) {
  if (!farm) {
    return null;
  }

  return (
    <section className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <button
            type="button"
            onClick={onBack}
            className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#138447] hover:text-[#0D6535]"
          >
            <ArrowLeft size={18} />
            Back to All Farms
          </button>

          <h1 className="text-2xl font-bold text-[#17251E]">{farm.name}</h1>

          <p className="mt-1 flex items-center gap-2 text-sm text-[#718078]">
            <MapPin size={16} />
            {farm.location}
          </p>
        </div>

        <span className="w-fit rounded-full bg-[#EAF5EF] px-4 py-2 text-sm font-semibold text-[#138447]">
          Registered Farm
        </span>
      </div>

      {/* FARM INFORMATION */}
      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <h2 className="text-lg font-bold text-[#17251E]">Farm Information</h2>

          <button
            type="button"
            onClick={onCreateProject}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#138447] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0D6535]"
          >
            <Plus size={18} />
            Create Project
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-[#EAF5EF] p-3 text-[#138447]">
              <Tractor size={22} />
            </div>

            <div>
              <p className="text-sm text-[#718078]">Farm Name</p>
              <p className="mt-1 font-semibold text-[#17251E]">{farm.name}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-[#EAF5EF] p-3 text-[#138447]">
              <MapPin size={22} />
            </div>

            <div>
              <p className="text-sm text-[#718078]">Location</p>
              <p className="mt-1 font-semibold text-[#17251E]">
                {farm.location}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-[#EAF5EF] p-3 text-[#138447]">
              <FolderKanban size={22} />
            </div>

            <div>
              <p className="text-sm text-[#718078]">Farm Type</p>
              <p className="mt-1 font-semibold text-[#17251E]">{farm.type}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-[#EAF5EF] p-3 text-[#138447]">
              <Ruler size={22} />
            </div>

            <div>
              <p className="text-sm text-[#718078]">Farm Size</p>
              <p className="mt-1 font-semibold text-[#17251E]">
                {farm.size} {farm.sizeUnit}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FarmDetails;
