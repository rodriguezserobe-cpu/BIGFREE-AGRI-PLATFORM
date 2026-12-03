import { useEffect, useState } from "react";
import { FolderKanban, Plus } from "lucide-react";

import ProjectCard from "./ProjectCard";
import ProjectForm from "./ProjectForm";
import ProjectDetails from "./ProjectDetails";

const FARMS_API = "http://localhost:5000/api/farms";
const PROJECTS_API = "http://localhost:5000/api/farm-projects";

function ProjectsPage({ mode = "all", initialFarmId = "" }) {
  const [farms, setFarms] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [editingProject, setEditingProject] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [showForm, setShowForm] = useState(mode === "create");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const getToken = () => localStorage.getItem("bigfree_token");

  useEffect(() => {
    const loadData = async () => {
      const token = getToken();

      if (!token) {
        setError("Please log in to view your farms.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const farmResponse = await fetch(FARMS_API, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const farmData = await farmResponse.json();

        if (!farmResponse.ok) {
          throw new Error(farmData.message || "Unable to load farms.");
        }

        const farmList = farmData.farms || [];
        setFarms(farmList);

        if (mode === "all") {
          const projectResults = await Promise.all(
            farmList.map(async (farm) => {
              const response = await fetch(`${PROJECTS_API}/farm/${farm._id}`, {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              });

              const data = await response.json();

              if (!response.ok) {
                throw new Error(
                  data.message || `Unable to load projects for ${farm.name}.`,
                );
              }

              return (data.projects || []).map((project) => ({
                ...project,
                farmId: farm._id,
                farmName: farm.name,
              }));
            }),
          );

          setProjects(projectResults.flat());
        }
      } catch (err) {
        setError(err.message || "Unable to load projects.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [initialFarmId, mode]);

  const refreshProjects = async () => {
    const token = getToken();

    const results = await Promise.all(
      farms.map(async (farm) => {
        const response = await fetch(`${PROJECTS_API}/farm/${farm._id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to refresh projects.");
        }

        return (data.projects || []).map((project) => ({
          ...project,
          farmId: farm._id,
          farmName: farm.name,
        }));
      }),
    );

    setProjects(results.flat());
  };

  const handleSaveProject = async (formData) => {
    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const isEditing = Boolean(editingProject);

      const farmId = formData.farmId || editingProject?.farmId;

      if (!farmId) {
        throw new Error("Please select a farm.");
      }

      const url = isEditing
        ? `${PROJECTS_API}/${editingProject._id}`
        : PROJECTS_API;

      const response = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify({
          ...formData,
          farmId,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to save project.");
      }

      setEditingProject(null);

      if (mode === "create") {
        setShowForm(false);
        setSuccess("Project created successfully.");
      } else {
        setShowForm(false);
        await refreshProjects();
      }
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProject = async (projectId) => {
    if (!window.confirm("Are you sure you want to delete this project?")) {
      return;
    }

    try {
      setDeletingId(projectId);
      setError("");

      const response = await fetch(`${PROJECTS_API}/${projectId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete project.");
      }

      setProjects((current) =>
        current.filter((project) => project._id !== projectId),
      );

      if (selectedProject?._id === projectId) {
        setSelectedProject(null);
      }
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-8 text-center text-gray-500">
        Loading projects...
      </div>
    );
  }

  if (error && farms.length === 0) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
        {error}
      </div>
    );
  }

  if (farms.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-gray-300 bg-white p-8 text-center">
        <FolderKanban size={36} className="mx-auto mb-3 text-gray-400" />
        <h2 className="font-semibold text-gray-700">No farms available</h2>
        <p className="mt-1 text-sm text-gray-500">
          Create a farm before adding farming projects.
        </p>
      </div>
    );
  }

  // CREATE PROJECT
  if (mode === "create") {
    if (success && !showForm) {
      return (
        <section className="max-w-3xl">
          <div className="rounded-xl border border-green-200 bg-green-50 p-6">
            <h2 className="text-lg font-bold text-green-800">
              Project Created Successfully
            </h2>

            <p className="mt-2 text-sm text-green-700">{success}</p>

            <button
              onClick={() => {
                setSuccess("");
                setError("");
                setShowForm(true);
              }}
              className="mt-5 flex items-center gap-2 rounded-lg bg-green-700 px-5 py-3 text-sm font-semibold text-white hover:bg-green-800"
            >
              <Plus size={18} />
              Create Another Project
            </button>
          </div>
        </section>
      );
    }

    return (
      <section>
        {error && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {showForm && (
          <ProjectForm
            farms={farms}
            initialFarmId={initialFarmId}
            onSave={handleSaveProject}
            onCancel={() => {
              setShowForm(false);
              setError("");
            }}
            saving={saving}
            error={error}
          />
        )}
      </section>
    );
  }

  // PROJECT DETAILS
  if (selectedProject) {
    return (
      <ProjectDetails
        project={selectedProject}
        onBack={() => setSelectedProject(null)}
      />
    );
  }

  // ALL PROJECTS
  return (
    <section>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#17251E]">All Projects</h1>

        <p className="mt-1 text-sm text-[#718078]">
          View and manage projects across all your farms.
        </p>
      </div>

      {error && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {showForm && (
        <ProjectForm
          farms={farms}
          project={editingProject}
          onSave={handleSaveProject}
          onCancel={() => {
            setShowForm(false);
            setEditingProject(null);
            setError("");
          }}
          saving={saving}
          error={error}
        />
      )}

      {!showForm && projects.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 bg-white p-8 text-center">
          <FolderKanban size={36} className="mx-auto mb-3 text-gray-400" />
          <h2 className="font-semibold text-gray-700">No projects yet</h2>
          <p className="mt-1 text-sm text-gray-500">
            Create your first farming project.
          </p>
        </div>
      ) : null}

      {!showForm && projects.length > 0 && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <div key={project._id}>
              <p className="mb-2 text-sm font-semibold text-gray-600">
                Farm: {project.farmName}
              </p>

              <ProjectCard
                project={project}
                onView={setSelectedProject}
                onEdit={(item) => {
                  setEditingProject(item);
                  setShowForm(true);
                  setError("");
                }}
                onDelete={handleDeleteProject}
                deleting={deletingId === project._id}
              />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default ProjectsPage;
