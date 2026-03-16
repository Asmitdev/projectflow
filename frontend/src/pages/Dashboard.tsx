import React, { useEffect, useState, useCallback } from "react";
import { toast } from "react-toastify";
import { useProjects } from "../context/ProjectContext";
import { useAuth } from "../context/AuthContext";
import type { Project, ProjectFormData } from "../types";
import ProjectCard from "../components/projects/ProjectCard";
import ProjectForm from "../components/projects/ProjectForm";
import Modal from "../components/common/Modal";
import Button from "../components/common/Button";
import Spinner from "../components/common/Spinner";

const LIMIT = 9;

// ── SVG Icons ────────────────────────────────────────
const IconFolder: React.FC<{ className?: string }> = ({
  className = "w-6 h-6",
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.8}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"
    />
  </svg>
);
const IconRocket: React.FC<{ className?: string }> = ({
  className = "w-6 h-6",
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.8}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.82m5.84-2.56a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.63 8.41m5.96 5.96a14.926 14.926 0 01-5.96 2.91m0 0a14.926 14.926 0 01-2.91-5.96m2.91 5.96L9.63 8.41m0 0a14.98 14.98 0 00-5.96 2.91"
    />
  </svg>
);
const IconCheckCircle: React.FC<{ className?: string }> = ({
  className = "w-6 h-6",
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.8}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);
const IconClipboard: React.FC<{ className?: string }> = ({
  className = "w-6 h-6",
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.8}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2
         M9 5a2 2 0 002 2h2a2 2 0 002-2
         M9 5a2 2 0 012-2h2a2 2 0 012 2
         m-6 9l2 2 4-4"
    />
  </svg>
);
const IconSearch: React.FC<{ className?: string }> = ({
  className = "w-4 h-4",
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
    />
  </svg>
);
const IconPlus: React.FC<{ className?: string }> = ({
  className = "w-4 h-4",
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
  </svg>
);
const IconWarning: React.FC<{ className?: string }> = ({
  className = "w-7 h-7",
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.8}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3
         L13.732 4c-.77-1.333-2.694-1.333-3.464 0
         L3.34 16c-.77 1.333.192 3 1.732 3z"
    />
  </svg>
);
const IconEmpty: React.FC<{ className?: string }> = ({
  className = "w-16 h-16",
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7
         m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5
         m16 0H4m10-5l-4 4m0 0l-4-4m4 4V3"
    />
  </svg>
);
const IconCheck: React.FC<{ className?: string }> = ({
  className = "w-4 h-4",
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2.5}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);
const IconClose: React.FC<{ className?: string }> = ({
  className = "w-3 h-3",
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2.5}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M6 18L18 6M6 6l12 12"
    />
  </svg>
);

// ── Types ────────────────────────────────────────────
type StatFilter = "all" | "active" | "completed" | "tasks";

interface StatCardConfig {
  key: StatFilter;
  label: string;
  filterLabel: string;
  statusValue: string;
  Icon: React.FC<{ className?: string }>;
  iconBg: string;
  iconColor: string;
  borderActive: string;
  bgActive: string;
  shadowActive: string;
  hoverBorder: string;
}

const STAT_CARD_CONFIG: StatCardConfig[] = [
  {
    key: "all",
    label: "Total Projects",
    filterLabel: "All Projects",
    statusValue: "",
    Icon: IconFolder,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    borderActive: "border-blue-500",
    bgActive: "bg-blue-50",
    shadowActive: "shadow-blue-100",
    hoverBorder: "hover:border-blue-300",
  },
  {
    key: "active",
    label: "Active",
    filterLabel: "Active Projects",
    statusValue: "active",
    Icon: IconRocket,
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
    borderActive: "border-emerald-500",
    bgActive: "bg-emerald-50",
    shadowActive: "shadow-emerald-100",
    hoverBorder: "hover:border-emerald-300",
  },
  {
    key: "completed",
    label: "Completed",
    filterLabel: "Completed Projects",
    statusValue: "completed",
    Icon: IconCheckCircle,
    iconBg: "bg-slate-100",
    iconColor: "text-slate-600",
    borderActive: "border-slate-500",
    bgActive: "bg-slate-50",
    shadowActive: "shadow-slate-100",
    hoverBorder: "hover:border-slate-400",
  },
  {
    key: "tasks",
    label: "Total Tasks",
    filterLabel: "All Tasks",
    statusValue: "",
    Icon: IconClipboard,
    iconBg: "bg-purple-100",
    iconColor: "text-purple-600",
    borderActive: "border-purple-500",
    bgActive: "bg-purple-50",
    shadowActive: "shadow-purple-100",
    hoverBorder: "hover:border-purple-300",
  },
];

// ── Dashboard ─────────────────────────────────────────
const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const {
    projects,
    isLoading,
    pagination,
    fetchProjects,
    createProject,
    updateProject,
    deleteProject,
  } = useProjects();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);
  const [activeCard, setActiveCard] = useState<StatFilter>("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editProject, setEditProject] = useState<Project | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [formLoading, setFormLoading] = useState(false);

  const [totalTasks, setTotalTasks] = useState(0);

  const load = useCallback(() => {
    fetchProjects({ page, limit: LIMIT, search, status: statusFilter });
  }, [fetchProjects, page, search, statusFilter]);

  useEffect(() => {
    load();
  }, [load]);
  useEffect(() => {
    setPage(1);
  }, [search, statusFilter]);

  useEffect(() => {
    if (statusFilter === "" && search === "") {
      const tasks = projects.reduce((acc, p) => acc + (p.taskCount || 0), 0);
      setTotalTasks(tasks);
    }
  }, [projects, statusFilter, search]);

  const handleCardClick = (card: StatFilter) => {
    if (card === activeCard) {
      setActiveCard("all");
      setStatusFilter("");
      setSearch("");
      return;
    }

    setActiveCard(card);
    setPage(1);
    setSearch("");

    const cfg = STAT_CARD_CONFIG.find((c) => c.key === card)!;
    setStatusFilter(cfg.statusValue);
  };

  const handleDropdownChange = (val: string) => {
    setStatusFilter(val);
    if (val === "") setActiveCard("all");
    else if (val === "active") setActiveCard("active");
    else if (val === "completed") setActiveCard("completed");
  };

  // ── CRUD ─────────────────────────────────────────
  const handleCreate = async (data: ProjectFormData) => {
    setFormLoading(true);
    try {
      await createProject(data);
      toast.success("Project created!");
      setModalOpen(false);
      load();
    } catch {
      toast.error("Failed to create project");
    } finally {
      setFormLoading(false);
    }
  };

  const handleUpdate = async (data: ProjectFormData) => {
    if (!editProject) return;
    setFormLoading(true);
    try {
      await updateProject(editProject._id, data);
      toast.success("Project updated!");
      setEditProject(null);
      load();
    } catch {
      toast.error("Failed to update project");
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteProject(deleteId);
      toast.success("Project deleted.");
      setDeleteId(null);
    } catch {
      toast.error("Failed to delete project");
    }
  };

  const activeCount = projects.filter((p) => p.status === "active").length;
  const completeCount = projects.filter((p) => p.status === "completed").length;
  const taskCount = projects.reduce((acc, p) => acc + (p.taskCount || 0), 0);

  const statValues: Record<StatFilter, number> = {
    all: pagination.total,
    active: statusFilter === "active" ? pagination.total : activeCount,
    completed: statusFilter === "completed" ? pagination.total : completeCount,
    tasks: taskCount,
  };

  const activeCardCfg = STAT_CARD_CONFIG.find((c) => c.key === activeCard)!;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Welcome back, {user?.name?.split(" ")[0]}
            </h1>
            <p className="text-gray-500 mt-1">
              Here's an overview of your projects
            </p>
          </div>
          <Button onClick={() => setModalOpen(true)} leftIcon={<IconPlus />}>
            New Project
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
          {STAT_CARD_CONFIG.map((cfg) => {
            const isActive = activeCard === cfg.key;
            return (
              <button
                key={cfg.key}
                onClick={() => handleCardClick(cfg.key)}
                className={`
                  bg-white rounded-2xl border-2 p-5 flex items-center gap-4
                  w-full text-left transition-all duration-200 cursor-pointer select-none
                  hover:shadow-md
                  ${
                    isActive
                      ? `${cfg.borderActive} ${cfg.bgActive} ${cfg.shadowActive} shadow-md`
                      : `border-gray-200 ${cfg.hoverBorder} shadow-sm`
                  }
                `}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${cfg.iconBg}`}
                >
                  <cfg.Icon className={`w-6 h-6 ${cfg.iconColor}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-2xl font-bold text-gray-900 leading-tight">
                    {statValues[cfg.key]}
                  </p>
                  <p className="text-sm text-gray-500 truncate">{cfg.label}</p>
                </div>
                {isActive && (
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${cfg.iconBg}`}
                  >
                    <IconCheck className={`w-3.5 h-3.5 ${cfg.iconColor}`} />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {activeCard !== "all" && (
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs text-gray-500">Filtered by:</span>
            <span
              className={`
              inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full border
              ${activeCardCfg.bgActive} ${activeCardCfg.borderActive} ${activeCardCfg.iconColor}
            `}
            >
              <activeCardCfg.Icon className="w-3.5 h-3.5" />
              {activeCardCfg.filterLabel}
              <button
                onClick={() => handleCardClick("all")}
                className="ml-1 opacity-60 hover:opacity-100 transition-opacity"
                title="Clear filter"
              >
                <IconClose className="w-3 h-3" />
              </button>
            </span>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
              <IconSearch className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 border border-gray-300 rounded-xl text-sm
                outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => handleDropdownChange(e.target.value)}
            className="px-4 py-2.5 border border-gray-300 rounded-xl text-sm outline-none
              focus:ring-2 focus:ring-blue-500 bg-white min-w-[160px]"
          >
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        {isLoading ? (
          <Spinner />
        ) : projects.length === 0 ? (
          <div className="text-center py-20">
            <div className="flex justify-center mb-4 text-gray-300">
              <IconEmpty className="w-20 h-20" />
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              No projects found
            </h3>
            <p className="text-gray-400 mb-6">
              {search || statusFilter
                ? "Try different filters."
                : "Create your first project to get started."}
            </p>
            {!search && !statusFilter && (
              <Button
                onClick={() => setModalOpen(true)}
                leftIcon={<IconPlus />}
              >
                Create Project
              </Button>
            )}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {projects.map((p) => (
                <ProjectCard
                  key={p._id}
                  project={p}
                  onEdit={setEditProject}
                  onDelete={setDeleteId}
                />
              ))}
            </div>
            {pagination.pages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-8">
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={page === 1}
                  onClick={() => setPage((p) => p - 1)}
                >
                  ← Previous
                </Button>
                <span className="text-sm text-gray-500 px-2">
                  Page {page} of {pagination.pages}
                </span>
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={page === pagination.pages}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Next →
                </Button>
              </div>
            )}
          </>
        )}
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Create New Project"
      >
        <ProjectForm onSubmit={handleCreate} isLoading={formLoading} />
      </Modal>
      <Modal
        isOpen={!!editProject}
        onClose={() => setEditProject(null)}
        title="Edit Project"
      >
        <ProjectForm
          onSubmit={handleUpdate}
          initialData={editProject}
          isLoading={formLoading}
        />
      </Modal>
      <Modal
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        title="Delete Project"
        size="sm"
      >
        <div className="text-center">
          <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <IconWarning className="w-7 h-7 text-red-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Delete Project?
          </h3>
          <p className="text-sm text-gray-500 mb-6">
            This will permanently delete the project and all its tasks.
          </p>
          <div className="flex gap-3 justify-center">
            <Button variant="secondary" onClick={() => setDeleteId(null)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleDelete}>
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Dashboard;
