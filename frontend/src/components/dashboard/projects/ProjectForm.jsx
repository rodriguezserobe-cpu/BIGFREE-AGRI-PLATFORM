import { useEffect, useState } from "react";
import { Save, X, FolderKanban } from "lucide-react";

const getTodayDate = () => {
  const today = new Date();

  return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
};

const getInitialForm = (farmId = "") => ({
  name: "",
  farmId,
  type: "Crop",
  customType: "",
  startDate: getTodayDate(),
  status: "Active",
  notes: "",
});

function ProjectForm({
  project,
  farms = [],
  initialFarmId = "",
  onSave,
  onCancel,
  saving,
  error,
}) {
  const [formData, setFormData] = useState(
    getInitialForm(initialFarmId || farms[0]?._id || ""),
  );

  useEffect(() => {
    if (project) {
      setFormData({
        name: project.name || "",
        farmId: project.farmId || project.farm?._id || "",
        type: project.type || "Crop",
        customType: project.customType || "",
        startDate: project.startDate
          ? new Date(project.startDate).toISOString().split("T")[0]
          : getTodayDate(),
        status: project.status || "Active",
        notes: project.notes || "",
      });
    } else {
      setFormData(getInitialForm(initialFarmId || farms[0]?._id || ""));
    }
  }, [project, farms, initialFarmId]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleTypeChange = (event) => {
    const value = event.target.value;

    setFormData((previous) => ({
      ...previous,
      type: value,
      customType: value === "Other" ? previous.customType : "",
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    onSave({
      ...formData,
      name: formData.name.trim(),
      customType: formData.type === "Other" ? formData.customType.trim() : "",
      notes: formData.notes.trim(),
    });
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[#17251E] outline-none transition placeholder:text-gray-400 focus:border-[#138447] focus:ring-2 focus:ring-green-100";

  const labelClass = "mb-2 block text-sm font-semibold text-[#34443A]";

  return (
    <section className="w-full">
      {/* HEADER */}
      <div className="mb-6 flex items-center gap-4">
        <div className="rounded-2xl bg-[#EAF5EF] p-4 text-[#138447]">
          <FolderKanban size={28} />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-[#17251E]">
            {project ? "Edit Project" : "Create New Project"}
          </h2>

          <p className="mt-1 text-sm text-[#718078]">
            Enter the details of your farming project.
          </p>
        </div>
      </div>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="w-full rounded-2xl border border-gray-100 bg-white p-6 shadow-sm lg:p-8"
      >
        <div className="mb-6 border-b border-gray-100 pb-4">
          <h3 className="text-lg font-bold text-[#17251E]">
            Project Information
          </h3>

          <p className="mt-1 text-sm text-[#718078]">
            Complete the fields below to save your project.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2">
          {/* PROJECT NAME */}
          <div>
            <label className={labelClass}>Project Name *</label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Green Bean Production"
              required
              className={inputClass}
            />
          </div>

          {/* SELECT FARM */}
          <div>
            <label className={labelClass}>Select Farm *</label>

            <select
              name="farmId"
              value={formData.farmId}
              onChange={handleChange}
              required
              className={inputClass}
            >
              <option value="">Choose a farm</option>

              {farms.map((farm) => (
                <option key={farm._id} value={farm._id}>
                  {farm.name}
                </option>
              ))}
            </select>
          </div>

          {/* PROJECT TYPE */}
          <div>
            <label className={labelClass}>Project Type *</label>

            <select
              name="type"
              value={formData.type}
              onChange={handleTypeChange}
              required
              className={inputClass}
            >
              <option value="Crop">Crop Production</option>
              <option value="Livestock">Livestock Production</option>
              <option value="Poultry">Poultry Production</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* CUSTOM TYPE */}
          {formData.type === "Other" && (
            <div>
              <label className={labelClass}>Describe Project Type *</label>

              <input
                type="text"
                name="customType"
                value={formData.customType}
                onChange={handleChange}
                placeholder="e.g. Fish Farming, Beekeeping"
                required
                className={inputClass}
              />
            </div>
          )}

          {/* START DATE */}
          <div>
            <label className={labelClass}>Start Date *</label>

            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              required
              className={inputClass}
            />
          </div>

          {/* STATUS */}
          <div>
            <label className={labelClass}>Project Status *</label>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              required
              className={inputClass}
            >
              <option value="Planned">Planned</option>
              <option value="Active">Active</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          {/* NOTES */}
          <div className="md:col-span-2">
            <label className={labelClass}>Project Notes</label>

            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows={3}
              placeholder="Describe the purpose or any important information about this project..."
              className={`${inputClass} resize-none`}
            />
          </div>
        </div>

        {/* ERROR */}
        {error && (
          <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* ACTION BUTTONS */}
        <div className="mt-8 flex flex-col-reverse gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
          >
            <X size={18} />
            Cancel
          </button>

          <button
            type="submit"
            disabled={saving || farms.length === 0}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#138447] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#0D6535] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Save size={18} />
            {saving ? "Saving..." : project ? "Update Project" : "Save Project"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default ProjectForm;
