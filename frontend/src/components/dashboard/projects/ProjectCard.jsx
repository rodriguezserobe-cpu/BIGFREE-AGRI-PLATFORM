import { CalendarDays, Pencil, Trash2, Eye } from "lucide-react";

function ProjectCard({ project, onEdit, onDelete, onView, deleting }) {
  const projectType =
    project.type === "Other" ? project.customType || "Other" : project.type;

  return (
    <div className="rounded-xl border border-gray-100 bg-[#FAFCFA] p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-bold text-[#17251E]">{project.name}</h3>

          <p className="mt-1 text-sm font-medium text-[#138447]">
            {projectType}
          </p>
        </div>

        <span className="rounded-full bg-[#EAF5EF] px-3 py-1 text-xs font-semibold text-[#138447]">
          {project.status}
        </span>
      </div>

      <div className="mt-4 flex items-center gap-2 text-sm text-[#718078]">
        <CalendarDays size={16} />

        {project.startDate
          ? new Date(project.startDate).toLocaleDateString()
          : "No start date"}
      </div>

      {project.notes && (
        <p className="mt-3 whitespace-pre-wrap text-sm text-[#526057]">
          {project.notes}
        </p>
      )}

      <div className="mt-5 flex flex-wrap gap-2 border-t border-gray-200 pt-4">
        <button
          type="button"
          onClick={() => onView(project)}
          className="flex items-center gap-2 rounded-lg bg-green-700 px-3 py-2 text-sm font-semibold text-white hover:bg-green-800"
        >
          <Eye size={16} />
          View Details
        </button>

        <button
          type="button"
          onClick={() => onEdit(project)}
          className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
        >
          <Pencil size={16} />
          Edit
        </button>

        <button
          type="button"
          onClick={() => onDelete(project._id)}
          disabled={deleting}
          className="flex items-center gap-2 rounded-lg border border-red-200 bg-white px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
        >
          <Trash2 size={16} />
          {deleting ? "Deleting..." : "Delete"}
        </button>
      </div>
    </div>
  );
}

export default ProjectCard;
