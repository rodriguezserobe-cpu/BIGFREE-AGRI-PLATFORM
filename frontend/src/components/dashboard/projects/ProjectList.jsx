import { useEffect, useState } from "react";
import { Plus, FolderOpen } from "lucide-react";

import ProjectForm from "./ProjectForm";
import ProjectCard from "./ProjectCard";
import ProjectDetails from "./ProjectDetails";

const API_BASE = "http://localhost:5000/api/farm-projects";

const ProjectList = ({ farmId, startWithForm = false }) => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(startWithForm);
  const [editingProject, setEditingProject] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");

  const getToken = () => localStorage.getItem("bigfree_token");

  const fetchProjects = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_BASE}/farm/${farmId}`, {
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load projects.");
      }

      setProjects(data.projects || []);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (farmId) {
      fetchProjects();
    }
  }, [farmId]);

  const handleSaveProject = async (formData) => {
    try {
      setSaving(true);
      setError("");

      const isEditing = Boolean(editingProject);

      const url = isEditing ? `${API_BASE}/${editingProject._id}` : API_BASE;

      const method = isEditing ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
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

      setShowForm(false);
      setEditingProject(null);

      await fetchProjects();
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  const handleEditProject = (project) => {
    setEditingProject(project);
    setShowForm(true);
    setError("");
  };

  const handleDeleteProject = async (projectId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this project?",
    );

    if (!confirmed) return;

    try {
      setDeletingId(projectId);
      setError("");

      const response = await fetch(`${API_BASE}/${projectId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete project.");
      }

      setProjects((currentProjects) =>
        currentProjects.filter((project) => project._id !== projectId),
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

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingProject(null);
    setError("");
  };

  const handleViewProject = (project) => {
    setSelectedProject(project);
    setShowForm(false);
    setEditingProject(null);
    setError("");
  };

  const handleBackToProjects = () => {
    setSelectedProject(null);
  };

  if (selectedProject) {
    return (
      <ProjectDetails project={selectedProject} onBack={handleBackToProjects} />
    );
  }

  // FORM VIEW: Display only the project form.
  if (showForm) {
    return (
      <section className="mt-8">
        <ProjectForm
          project={editingProject}
          onSave={handleSaveProject}
          onCancel={handleCancelForm}
          saving={saving}
          error={error}
        />
      </section>
    );
  }

  // PROJECT LIST VIEW: Display projects only when the form is closed.
  return (
    <section className="mt-8">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Farm Projects</h2>

          <p className="mt-1 text-sm text-gray-500">
            Manage your crops, livestock, and poultry projects.
          </p>
        </div>

        <button
          onClick={() => {
            setEditingProject(null);
            setShowForm(true);
            setError("");
          }}
          className="flex items-center justify-center gap-2 rounded-lg bg-green-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-800"
        >
          <Plus size={18} />
          Add Project
        </button>
      </div>

      {error && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="rounded-xl border border-gray-200 bg-white p-8 text-center text-gray-500">
          Loading projects...
        </div>
      ) : projects.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 bg-white p-8 text-center">
          <FolderOpen size={36} className="mx-auto mb-3 text-gray-400" />

          <h3 className="font-semibold text-gray-700">No projects yet</h3>

          <p className="mt-1 text-sm text-gray-500">
            Add your first crop, livestock, or poultry project.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard
              key={project._id}
              project={project}
              onEdit={handleEditProject}
              onDelete={handleDeleteProject}
              onView={handleViewProject}
              deleting={deletingId === project._id}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default ProjectList;
