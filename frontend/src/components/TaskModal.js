'use client';

import { useState, useEffect } from 'react';

const defaultForm = { title: '', description: '', status: 'todo', priority: 'medium', dueDate: '' };

export default function TaskModal({ task, onClose, onSave }) {
  const [form, setForm] = useState(defaultForm);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (task) {
      setForm({
        title: task.title || '',
        description: task.description || '',
        status: task.status || 'todo',
        priority: task.priority || 'medium',
        dueDate: task.dueDate ? task.dueDate.slice(0, 10) : '',
      });
    } else {
      setForm(defaultForm);
    }
  }, [task]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const payload = { ...form };
    if (!payload.dueDate) delete payload.dueDate;
    await onSave(payload);
    setLoading(false);
  };

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-ink-900 border border-ink-700 rounded-2xl w-full max-w-md shadow-2xl animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-ink-800">
          <div>
            <p className="text-ink-500 text-xs font-mono tracking-widest uppercase mb-1">
              {task ? 'Edit Task' : 'New Task'}
            </p>
            <h2 className="text-ink-100 font-display text-xl">
              {task ? task.title : 'Create a task'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-ink-600 hover:text-ink-300 transition-colors text-xl leading-none"
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-ink-400 text-xs font-mono tracking-wider uppercase mb-2">Title *</label>
            <input
              className="input-field"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="What needs to be done?"
              required
            />
          </div>

          <div>
            <label className="block text-ink-400 text-xs font-mono tracking-wider uppercase mb-2">Description</label>
            <textarea
              className="input-field resize-none"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Add some context..."
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-ink-400 text-xs font-mono tracking-wider uppercase mb-2">Status</label>
              <div className="relative">
                <select className="select-field w-full" name="status" value={form.status} onChange={handleChange}>
                  <option value="todo">To Do</option>
                  <option value="in_progress">In Progress</option>
                  <option value="done">Done</option>
                </select>
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink-500 text-xs">▾</span>
              </div>
            </div>
            <div>
              <label className="block text-ink-400 text-xs font-mono tracking-wider uppercase mb-2">Priority</label>
              <div className="relative">
                <select className="select-field w-full" name="priority" value={form.priority} onChange={handleChange}>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink-500 text-xs">▾</span>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-ink-400 text-xs font-mono tracking-wider uppercase mb-2">Due Date</label>
            <input
              className="input-field"
              type="date"
              name="dueDate"
              value={form.dueDate}
              onChange={handleChange}
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 btn-ghost"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-amber-500 hover:bg-amber-400 text-ink-950 font-semibold py-2.5 px-6 rounded-lg transition-all duration-200 text-sm active:scale-95 disabled:opacity-50"
            >
              {loading ? 'Saving...' : task ? 'Update' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
