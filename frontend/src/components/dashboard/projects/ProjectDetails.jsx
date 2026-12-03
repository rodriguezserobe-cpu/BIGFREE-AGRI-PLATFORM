import {
  ArrowLeft,
  CalendarDays,
  FolderKanban,
  Sprout,
  Building2,
  FileText,
} from "lucide-react";

function ProjectDetails({ project, onBack }) {
  if (!project) {
    return null;
  }

  const projectType =
    project.type === "Other" ? project.customType || "Other" : project.type;

  const startDate = project.startDate
    ? new Date(project.startDate).toLocaleDateString()
    : "Not set";

  return (
    <section className="space-y-6">
      {/* HEADER */}
      <div>
        <button
          type="button"
          onClick={onBack}
          className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#138447] hover:text-[#0D6535]"
        >
          <ArrowLeft size={18} />
          Back to Projects
        </button>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-[#17251E]">
              {project.name}
            </h1>

            <p className="mt-1 text-sm text-[#718078]">Project Information</p>
          </div>

          <span className="w-fit rounded-full bg-[#EAF5EF] px-4 py-2 text-sm font-semibold text-[#138447]">
            {project.status}
          </span>
        </div>
      </div>

      {/* PROJECT INFORMATION */}
      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <h2 className="mb-6 text-lg font-bold text-[#17251E]">
          Project Information
        </h2>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* PROJECT NAME */}
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-[#EAF5EF] p-3 text-[#138447]">
              <Sprout size={22} />
            </div>

            <div>
              <p className="text-sm text-[#718078]">Project Name</p>
              <p className="mt-1 font-semibold text-[#17251E]">
                {project.name}
              </p>
            </div>
          </div>

          {/* PROJECT TYPE */}
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-[#EAF5EF] p-3 text-[#138447]">
              <FolderKanban size={22} />
            </div>

            <div>
              <p className="text-sm text-[#718078]">Project Type</p>
              <p className="mt-1 font-semibold text-[#17251E]">{projectType}</p>
            </div>
          </div>

          {/* FARM NAME */}
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-[#EAF5EF] p-3 text-[#138447]">
              <Building2 size={22} />
            </div>

            <div>
              <p className="text-sm text-[#718078]">Farm Name</p>
              <p className="mt-1 font-semibold text-[#17251E]">
                {project.farmName || "Not available"}
              </p>
            </div>
          </div>

          {/* START DATE */}
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-[#EAF5EF] p-3 text-[#138447]">
              <CalendarDays size={22} />
            </div>

            <div>
              <p className="text-sm text-[#718078]">Start Date</p>
              <p className="mt-1 font-semibold text-[#17251E]">{startDate}</p>
            </div>
          </div>
        </div>

        {/* NOTES */}
        <div className="mt-6 border-t border-gray-100 pt-5">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-[#EAF5EF] p-3 text-[#138447]">
              <FileText size={22} />
            </div>

            <div>
              <p className="text-sm font-semibold text-[#718078]">
                Project Notes
              </p>

              <p className="mt-2 whitespace-pre-wrap text-sm text-[#34443A]">
                {project.notes || "No project notes available."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProjectDetails;
