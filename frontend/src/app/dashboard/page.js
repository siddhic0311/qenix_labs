'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import api from '../../lib/api';
import TaskCard from '../../components/TaskCard';
import TaskModal from '../../components/TaskModal';
import toast from 'react-hot-toast';

const STATS_CONFIG = [
  { key: 'total', label: 'Total', color: 'text-ink-300' },
  { key: 'todo', label: 'To Do', color: 'text-ink-400' },
  { key: 'in_progress', label: 'In Progress', color: 'text-amber-400' },
  { key: 'done', label: 'Done', color: 'text-emerald-400' },
];

export default function DashboardPage() {
  const { user, loading: authLoading, logout } = useAuth();
  const router = useRouter();

  const [tasks, setTasks] = useState([]);
  const [tasksLoading, setTasksLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filters, setFilters] = useState({ status: '', priority: '', sortBy: 'createdAt', order: 'desc' });

  useEffect(() => {
    if (!authLoading && !user) router.replace('/login');
  }, [user, authLoading, router]);

  const fetchTasks = useCallback(async () => {
    setTasksLoading(true);
    try {
      const params = {};
      if (filters.status) params.status = filters.status;
      if (filters.priority) params.priority = filters.priority;
      params.sortBy = filters.sortBy;
      params.order = filters.order;
      const { data } = await api.get('/tasks', { params });
      setTasks(data);
    } catch {
      toast.error('Failed to load tasks');
    } finally {
      setTasksLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    if (user) fetchTasks();
  }, [user, fetchTasks]);

  const stats = {
    total: tasks.length,
    todo: tasks.filter(t => t.status === 'todo').length,
    in_progress: tasks.filter(t => t.status === 'in_progress').length,
    done: tasks.filter(t => t.status === 'done').length,
  };

  const handleFilterChange = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

  const openCreate = () => { setEditingTask(null); setModalOpen(true); };
  const openEdit = (task) => {
    // Handle "mark done" quick action from card
    if (task._markDone) {
      const { _markDone, ...cleanTask } = task;
      handleSave({ status: 'done' }, cleanTask._id);
      return;
    }
    setEditingTask(task);
    setModalOpen(true);
  };

  const handleSave = async (formData, taskId) => {
    const id = taskId || editingTask?._id;
    try {
      if (id && !editingTask || taskId) {
        // Quick update (mark done)
        const { data } = await api.patch(`/tasks/${id}`, formData);
        setTasks(prev => prev.map(t => t._id === data._id ? data : t));
        toast.success('Task updated');
      } else if (editingTask) {
        const { data } = await api.patch(`/tasks/${editingTask._id}`, formData);
        setTasks(prev => prev.map(t => t._id === data._id ? data : t));
        toast.success('Task updated');
        setModalOpen(false);
      } else {
        const { data } = await api.post('/tasks', formData);
        setTasks(prev => [data, ...prev]);
        toast.success('Task created');
        setModalOpen(false);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await api.delete(`/tasks/${id}`);
      setTasks(prev => prev.filter(t => t._id !== id));
      toast.success('Task deleted');
    } catch {
      toast.error('Failed to delete task');
    }
  };

  if (authLoading) return (
    <div className="min-h-screen bg-ink-950 flex items-center justify-center">
      <p className="text-ink-500 font-mono text-sm">Loading...</p>
    </div>
  );
  if (!user) return null;

  return (
    <div className="min-h-screen bg-ink-950">
      {/* Navbar */}
      <nav className="sticky top-0 z-10 bg-ink-950/90 backdrop-blur-md border-b border-ink-800">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <span className="font-mono text-amber-500 text-sm tracking-widest uppercase">Task Manager</span>
          <div className="flex items-center gap-4">
            <span className="text-ink-400 text-sm hidden sm:block">
              {user.name}
            </span>
            <button
              onClick={logout}
              className="text-ink-500 hover:text-ink-300 transition-colors text-xs font-mono tracking-wider uppercase"
            >
              Sign out
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-ink-500 text-xs font-mono tracking-widest uppercase mb-2">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </p>
            <h1 className="font-display text-4xl text-ink-100">Your tasks</h1>
          </div>
          <button
            onClick={openCreate}
            className="bg-amber-500 hover:bg-amber-400 text-ink-950 font-semibold py-2.5 px-5 rounded-lg transition-all duration-200 text-sm active:scale-95 flex items-center gap-2"
          >
            <span className="text-lg leading-none">+</span> New Task
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-3 mb-8">
          {STATS_CONFIG.map(({ key, label, color }) => (
            <div key={key} className="bg-ink-900 border border-ink-800 rounded-xl p-4">
              <p className={`font-mono text-2xl font-medium ${color}`}>{stats[key]}</p>
              <p className="text-ink-500 text-xs mt-1">{label}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          {[
            { name: 'status', options: [['', 'All statuses'], ['todo', 'To Do'], ['in_progress', 'In Progress'], ['done', 'Done']] },
            { name: 'priority', options: [['', 'All priorities'], ['low', 'Low'], ['medium', 'Medium'], ['high', 'High']] },
            { name: 'sortBy', options: [['createdAt', 'Sort: Created'], ['dueDate', 'Sort: Due date'], ['priority', 'Sort: Priority']] },
            { name: 'order', options: [['desc', 'Newest first'], ['asc', 'Oldest first']] },
          ].map(({ name, options }) => (
            <div key={name} className="relative">
              <select
                name={name}
                value={filters[name]}
                onChange={handleFilterChange}
                className="select-field"
              >
                {options.map(([val, label]) => (
                  <option key={val} value={val}>{label}</option>
                ))}
              </select>
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink-500 text-xs">▾</span>
            </div>
          ))}

          {(filters.status || filters.priority) && (
            <button
              onClick={() => setFilters({ status: '', priority: '', sortBy: 'createdAt', order: 'desc' })}
              className="text-xs text-ink-500 hover:text-ink-300 transition-colors font-mono px-3 py-2 bg-ink-900 border border-ink-800 rounded-lg"
            >
              Clear filters ✕
            </button>
          )}
        </div>

        {/* Tasks */}
        {tasksLoading ? (
          <div className="flex items-center justify-center py-24">
            <p className="text-ink-600 font-mono text-sm">Loading tasks...</p>
          </div>
        ) : tasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="text-5xl mb-4 opacity-20">◫</div>
            <p className="text-ink-400 text-lg font-display mb-1">No tasks found</p>
            <p className="text-ink-600 text-sm mb-6">
              {filters.status || filters.priority ? 'Try clearing your filters' : 'Create your first task to get started'}
            </p>
            {!filters.status && !filters.priority && (
              <button onClick={openCreate} className="btn-ghost">
                + Create a task
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {tasks.map(task => (
              <TaskCard key={task._id} task={task} onEdit={openEdit} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </div>

      {modalOpen && (
        <TaskModal
          task={editingTask}
          onClose={() => setModalOpen(false)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
