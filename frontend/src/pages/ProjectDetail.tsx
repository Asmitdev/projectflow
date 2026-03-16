import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { format } from 'date-fns';
import { useProjects } from '../context/ProjectContext';
import { useTasks } from '../context/TaskContext';
import type { Task, TaskFormData } from '../types';
import TaskCard from '../components/tasks/TaskCard';
import TaskForm from '../components/tasks/TaskForm';
import Modal from '../components/common/Modal';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Spinner from '../components/common/Spinner';

type FilterStatus = '' | 'todo' | 'in-progress' | 'done';

const COLUMNS: { key: Task['status']; label: string }[] = [
  { key: 'todo',        label: 'To Do'       },
  { key: 'in-progress', label: 'In Progress' },
  { key: 'done',        label: 'Done'        },
];

const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { currentProject, isLoading: projectLoading, fetchProject } = useProjects();
  const {
    tasks, isLoading: tasksLoading,
    fetchTasks, createTask, updateTask, deleteTask,
  } = useTasks();

  const [statusFilter, setStatusFilter] = useState<FilterStatus>('');
  const [view, setView]               = useState<'board' | 'list'>('board');
  const [modalOpen, setModalOpen]     = useState(false);
  const [editTask, setEditTask]       = useState<Task | null>(null);
  const [deleteId, setDeleteId]       = useState<string | null>(null);
  const [formLoading, setFormLoading] = useState(false);

  useEffect(() => {
    if (id) {
      fetchProject(id);
      fetchTasks(id, statusFilter || undefined);
    }
  }, [id, statusFilter]);

  const handleCreate = async (data: TaskFormData) => {
    if (!id) return;
    setFormLoading(true);
    try {
      await createTask(id, data);
      toast.success('Task created!');
      setModalOpen(false);
    } catch {
      toast.error('Failed to create task');
    } finally {
      setFormLoading(false);
    }
  };

  const handleUpdate = async (data: TaskFormData) => {
    if (!editTask) return;
    setFormLoading(true);
    try {
      await updateTask(editTask._id, data);
      toast.success('Task updated!');
      setEditTask(null);
    } catch {
      toast.error('Failed to update task');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteTask(deleteId);
      toast.success('Task deleted.');
      setDeleteId(null);
    } catch {
      toast.error('Failed to delete task');
    }
  };

  const handleStatusChange = async (taskId: string, status: Task['status']) => {
    try {
      await updateTask(taskId, { status } as TaskFormData);
      toast.success(`Moved to ${status}`);
    } catch {
      toast.error('Failed to update status');
    }
  };

  const byStatus = (s: Task['status']) => tasks.filter(t => t.status === s);

  const doneCount = byStatus('done').length;
  const progress  = tasks.length > 0 ? Math.round((doneCount / tasks.length) * 100) : 0;

  if (projectLoading) return <Spinner fullPage />;
  if (!currentProject) return (
    <div className="flex items-center justify-center min-h-screen flex-col gap-4">
      <p className="text-gray-500 text-lg">Project not found.</p>
      <Button onClick={() => navigate('/dashboard')}>← Back</Button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        <button
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-blue-600 mb-6 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Dashboard
        </button>

        <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h1 className="text-2xl font-bold text-gray-900 truncate">
                  {currentProject.title}
                </h1>
                <Badge status={currentProject.status} />
              </div>
              {currentProject.description && (
                <p className="text-gray-500 text-sm mb-3">{currentProject.description}</p>
              )}
              <div className="flex items-center gap-4 text-xs text-gray-400 flex-wrap">
                <span>Created {format(new Date(currentProject.createdAt), 'MMM d, yyyy')}</span>
                <span>· {tasks.length} tasks</span>
                <span className="text-green-600 font-medium">· {progress}% complete</span>
              </div>
            </div>
            <Button
              onClick={() => setModalOpen(true)}
              leftIcon={
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              }
            >
              Add Task
            </Button>
          </div>

          {tasks.length > 0 && (
            <div className="mt-4">
              <div className="flex justify-between text-xs text-gray-400 mb-1.5">
                <span>Progress</span>
                <span>{doneCount}/{tasks.length} done</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
          <div className="flex gap-1 bg-white border border-gray-200 rounded-xl p-1 flex-wrap">
            {([
              { value: '' as FilterStatus,            label: `All (${tasks.length})` },
              { value: 'todo' as FilterStatus,         label: `To Do (${byStatus('todo').length})` },
              { value: 'in-progress' as FilterStatus,  label: `In Progress (${byStatus('in-progress').length})` },
              { value: 'done' as FilterStatus,         label: `Done (${doneCount})` },
            ]).map(tab => (
              <button
                key={tab.value}
                onClick={() => setStatusFilter(tab.value)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all whitespace-nowrap
                  ${statusFilter === tab.value
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex gap-1 bg-white border border-gray-200 rounded-xl p-1">
            {(['board', 'list'] as const).map(v => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all capitalize
                  ${view === v ? 'bg-gray-900 text-white' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {v === 'board' ? '⬜ Board' : '☰ List'}
              </button>
            ))}
          </div>
        </div>

        {tasksLoading ? (
          <Spinner />
        ) : tasks.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-200">
            <div className="text-5xl mb-4">📋</div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">No tasks yet</h3>
            <p className="text-gray-400 mb-6">Add your first task to get started.</p>
            <Button onClick={() => setModalOpen(true)}>Add Task</Button>
          </div>
        ) : view === 'board' ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {COLUMNS.map(col => {
              const colTasks = statusFilter ? tasks : byStatus(col.key);
              if (statusFilter && col.key !== statusFilter) return null;
              return (
                <div key={col.key}>
                  <div className="flex items-center gap-2 mb-3">
                    <h3 className="text-sm font-semibold text-gray-700">{col.label}</h3>
                    <span className="bg-gray-100 text-gray-500 text-xs font-medium px-2 py-0.5 rounded-full">
                      {colTasks.length}
                    </span>
                  </div>
                  <div className="flex flex-col gap-3 min-h-[80px]">
                    {colTasks.length === 0 ? (
                      <div className="border-2 border-dashed border-gray-200 rounded-xl flex items-center justify-center py-8">
                        <p className="text-xs text-gray-400">Empty</p>
                      </div>
                    ) : (
                      colTasks.map(task => (
                        <TaskCard
                          key={task._id} task={task}
                          onEdit={setEditTask}
                          onDelete={setDeleteId}
                          onStatusChange={handleStatusChange}
                        />
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
            {tasks.map((task, idx) => (
              <div
                key={task._id}
                className={`flex items-center justify-between p-4 gap-4 hover:bg-gray-50
                  ${idx < tasks.length - 1 ? 'border-b border-gray-100' : ''}`}
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <div className={`w-2 h-2 rounded-full flex-shrink-0
                    ${task.status === 'done' ? 'bg-green-500' : task.status === 'in-progress' ? 'bg-blue-500' : 'bg-amber-500'}`}
                  />
                  <div className="min-w-0">
                    <p className={`text-sm font-medium truncate
                      ${task.status === 'done' ? 'line-through text-gray-400' : 'text-gray-900'}`}>
                      {task.title}
                    </p>
                    {task.description && (
                      <p className="text-xs text-gray-400 truncate">{task.description}</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  {task.dueDate && (
                    <span className="text-xs text-gray-400 hidden sm:block">
                      {format(new Date(task.dueDate), 'MMM d')}
                    </span>
                  )}
                  <Badge status={task.status} />
                  <div className="flex gap-1">
                    <Button size="sm" variant="ghost" onClick={() => setEditTask(task)}>
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </Button>
                    <Button size="sm" variant="ghost" className="hover:text-red-500 hover:bg-red-50"
                      onClick={() => setDeleteId(task._id)}>
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Create New Task">
        <TaskForm onSubmit={handleCreate} isLoading={formLoading} />
      </Modal>
      <Modal isOpen={!!editTask} onClose={() => setEditTask(null)} title="Edit Task">
        <TaskForm onSubmit={handleUpdate} initialData={editTask} isLoading={formLoading} />
      </Modal>
      <Modal isOpen={!!deleteId} onClose={() => setDeleteId(null)} title="Delete Task" size="sm">
        <div className="text-center">
          <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Delete Task?</h3>
          <p className="text-sm text-gray-500 mb-6">This action cannot be undone.</p>
          <div className="flex gap-3 justify-center">
            <Button variant="secondary" onClick={() => setDeleteId(null)}>Cancel</Button>
            <Button variant="danger" onClick={handleDelete}>Delete</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
export default ProjectDetail;