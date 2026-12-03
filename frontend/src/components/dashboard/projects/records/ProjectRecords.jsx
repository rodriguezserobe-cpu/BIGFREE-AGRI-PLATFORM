import { useEffect, useState } from "react";
import { ClipboardList, Plus, X } from "lucide-react";

import ProjectRecordList from "./ProjectRecordList";
import ProjectRecordForm from "./ProjectRecordForm";

function ProjectRecords({ projectId }) {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (!projectId) return;

    const fetchRecords = async () => {
      try {
        setLoading(true);
        setError("");

        const token = localStorage.getItem("bigfree_token");

        const response = await fetch(
          `http://localhost:5000/api/project-records/project/${projectId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load records");
        }

        setRecords(
          Array.isArray(data) ? data : data.records || data.data || [],
        );
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRecords();
  }, [projectId]);

  const handleRecordCreated = (record) => {
    setRecords((previous) => [record, ...previous]);
    setShowForm(false);
  };

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[#EAF5EF] p-3 text-[#138447]">
            <ClipboardList size={22} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#17251E]">
              Project Records
            </h2>

            <p className="text-sm text-[#718078]">
              Purchases, expenses, production, sales, and more.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowForm((previous) => !previous)}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#138447] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0D6535]"
        >
          {showForm ? <X size={18} /> : <Plus size={18} />}
          {showForm ? "Close Form" : "Add Record"}
        </button>
      </div>

      {showForm && (
        <ProjectRecordForm
          projectId={projectId}
          onRecordCreated={handleRecordCreated}
        />
      )}

      {loading ? (
        <p className="py-6 text-center text-sm text-[#718078]">
          Loading records...
        </p>
      ) : error ? (
        <p className="rounded-xl bg-red-50 p-4 text-sm text-red-600">{error}</p>
      ) : (
        <ProjectRecordList records={records} />
      )}
    </div>
  );
}

export default ProjectRecords;
