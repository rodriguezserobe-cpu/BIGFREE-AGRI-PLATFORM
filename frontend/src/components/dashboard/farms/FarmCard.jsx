import { useState } from "react";
import {
  MapPin,
  Sprout,
  Tractor,
  MoreVertical,
  CalendarDays,
  ArrowRight,
  Pencil,
  Trash2,
} from "lucide-react";

function FarmCard({ farm, onView, onEdit, onDelete }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="relative rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md">
      {/* FARM HEADER */}
      <div className="mb-4 flex items-start justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF5EF] text-[#138447]">
          <Tractor size={24} />
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Farm options"
            aria-expanded={menuOpen}
            className="text-[#718078] transition hover:text-[#17251E]"
          >
            <MoreVertical size={20} />
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-8 z-10 w-44 rounded-xl border border-gray-100 bg-white p-2 shadow-lg">
              {/* EDIT FARM */}
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onEdit(farm);
                }}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[#17251E] transition hover:bg-[#EAF5EF] hover:text-[#138447]"
              >
                <Pencil size={16} />
                Edit Farm
              </button>

              {/* DELETE FARM */}
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onDelete(farm);
                }}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
              >
                <Trash2 size={16} />
                Delete Farm
              </button>
            </div>
          )}
        </div>
      </div>

      {/* FARM NAME */}
      <h3 className="text-lg font-bold text-[#17251E]">{farm.name}</h3>

      {/* FARM DETAILS */}
      <div className="mt-4 space-y-3">
        <div className="flex items-center gap-2 text-sm text-[#718078]">
          <MapPin size={16} className="text-[#138447]" />
          {farm.location}
        </div>

        <div className="flex items-center gap-2 text-sm text-[#718078]">
          <Sprout size={16} className="text-[#138447]" />
          {farm.type}
        </div>

        <div className="flex items-center gap-2 text-sm text-[#718078]">
          <CalendarDays size={16} className="text-[#138447]" />
          {farm.size} {farm.sizeUnit}
        </div>
      </div>

      {/* VIEW FARM BUTTON */}
      <div className="mt-5 border-t border-gray-100 pt-4">
        <button
          type="button"
          onClick={() => onView(farm)}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#EAF5EF] py-3 text-sm font-semibold text-[#138447] transition hover:bg-[#138447] hover:text-white"
        >
          View Farm
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}

export default FarmCard;
