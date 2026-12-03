import { useState } from "react";

const initialForm = {
  recordType: "Purchase",
  title: "",
  date: new Date().toISOString().split("T")[0],
  quantity: "",
  unit: "",
  amount: "",
  partyName: "",
  description: "",
  notes: "",
};

function ProjectRecordForm({ projectId, onRecordCreated }) {
  const [form, setForm] = useState(initialForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");

      const token = localStorage.getItem("bigfree_token");

      const response = await fetch(
        `http://localhost:5000/api/project-records/project/${projectId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            ...form,
            quantity: form.quantity === "" ? undefined : Number(form.quantity),
            amount: form.amount === "" ? undefined : Number(form.amount),
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to save record");
      }

      setForm(initialForm);
      onRecordCreated(data.record || data);
    } catch (error) {
      setError(error.message);
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#138447]";

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 rounded-xl border border-gray-100 bg-[#FAFCFA] p-5"
    >
      <h3 className="mb-4 font-bold text-[#17251E]">Add Project Record</h3>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-[#34443A]">
            Record Type *
          </label>
          <select
            name="recordType"
            value={form.recordType}
            onChange={handleChange}
            className={inputClass}
          >
            {[
              "Purchase",
              "Treatment",
              "Production",
              "Sale",
              "Expense",
              "Income",
              "Other",
            ].map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-[#34443A]">
            Title *
          </label>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            required
            placeholder="e.g. Bought fertilizer"
            className={inputClass}
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-[#34443A]">
            Date
          </label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-[#34443A]">
            Amount (M)
          </label>
          <input
            type="number"
            min="0"
            step="0.01"
            name="amount"
            value={form.amount}
            onChange={handleChange}
            placeholder="0.00"
            className={inputClass}
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-[#34443A]">
            Quantity
          </label>
          <input
            type="number"
            min="0"
            step="any"
            name="quantity"
            value={form.quantity}
            onChange={handleChange}
            placeholder="Quantity"
            className={inputClass}
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-[#34443A]">
            Unit
          </label>
          <input
            name="unit"
            value={form.unit}
            onChange={handleChange}
            placeholder="e.g. kg, bags, crates"
            className={inputClass}
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-[#34443A]">
            Person / Business
          </label>
          <input
            name="partyName"
            value={form.partyName}
            onChange={handleChange}
            placeholder="Supplier or buyer"
            className={inputClass}
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-[#34443A]">
            Description
          </label>
          <input
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Short description"
            className={inputClass}
          />
        </div>
      </div>

      <div className="mt-4">
        <label className="mb-1 block text-sm font-medium text-[#34443A]">
          Notes
        </label>
        <textarea
          name="notes"
          value={form.notes}
          onChange={handleChange}
          rows={3}
          placeholder="Additional details..."
          className={inputClass}
        />
      </div>

      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={saving}
        className="mt-4 rounded-xl bg-[#138447] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0D6535] disabled:opacity-60"
      >
        {saving ? "Saving..." : "Save Record"}
      </button>
    </form>
  );
}

export default ProjectRecordForm;
