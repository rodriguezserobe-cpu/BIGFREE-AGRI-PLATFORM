function FarmForm({
  farmForm,
  setFarmForm,
  onSubmit,
  onCancel,
  saving,
  error,
  isEditing,
}) {
  return (
    <section>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#17251E]">
          {isEditing ? "Edit Farm" : "Add New Farm"}
        </h1>

        <p className="mt-1 text-sm text-[#718078]">
          {isEditing
            ? "Update your farm details."
            : "Enter the details of your farm."}
        </p>
      </div>

      <form
        onSubmit={onSubmit}
        className="max-w-4xl rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#17251E]">
              Farm Name
            </label>
            <input
              type="text"
              required
              value={farmForm.name}
              onChange={(e) =>
                setFarmForm({ ...farmForm, name: e.target.value })
              }
              placeholder="Enter farm name"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#138447]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#17251E]">
              Farm Location
            </label>
            <input
              type="text"
              required
              value={farmForm.location}
              onChange={(e) =>
                setFarmForm({ ...farmForm, location: e.target.value })
              }
              placeholder="Enter farm location"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#138447]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#17251E]">
              Farm Type
            </label>
            <select
              value={farmForm.type}
              onChange={(e) =>
                setFarmForm({ ...farmForm, type: e.target.value })
              }
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#138447]"
            >
              <option>Mixed Farming</option>
              <option>Crop Farming</option>
              <option>Livestock Farming</option>
              <option>Poultry Farming</option>
              <option>Vegetable Farming</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#17251E]">
              Farm Size
            </label>
            <div className="flex gap-3">
              <input
                type="number"
                required
                min="0"
                step="0.01"
                value={farmForm.size}
                onChange={(e) =>
                  setFarmForm({ ...farmForm, size: e.target.value })
                }
                placeholder="Example: 5"
                className="w-1/2 min-w-0 rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#138447]"
              />

              <select
                value={farmForm.sizeUnit}
                onChange={(e) =>
                  setFarmForm({
                    ...farmForm,
                    sizeUnit: e.target.value,
                  })
                }
                className="w-1/2 min-w-0 rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm outline-none focus:border-[#138447]"
              >
                <option value="hectares">Hectares</option>
                <option value="acres">Acres</option>
                <option value="square metres">Square metres</option>
                <option value="square feet">Square feet</option>
              </select>
            </div>
          </div>
        </div>

        {error && (
          <div className="mt-5 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="mt-7 flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={saving}
            className="rounded-xl bg-[#138447] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0D6535] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? "Saving..." : isEditing ? "Update Farm" : "Save Farm"}
          </button>

          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-gray-200 px-6 py-3 text-sm font-semibold text-[#718078] hover:bg-gray-50"
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}

export default FarmForm;
