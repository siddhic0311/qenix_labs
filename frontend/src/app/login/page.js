'use client';

import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import Link from 'next/link';

export default function LoginPage() {
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success('Welcome back');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-ink-950 flex">
      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 bg-ink-900 border-r border-ink-800 p-12">
        <div>
          <span className="font-mono text-amber-500 text-sm tracking-widest uppercase">Task Manager</span>
        </div>
        <div>
          <p className="font-display text-5xl text-ink-100 leading-tight mb-6">
            Every great<br />work starts<br />with a task.
          </p>
          <p className="text-ink-400 text-sm leading-relaxed max-w-xs">
            Capture everything. Prioritize ruthlessly. Ship what matters.
          </p>
        </div>
        <div className="flex gap-6">
          <div className="text-center">
            <p className="font-mono text-amber-500 text-2xl font-medium">∞</p>
            <p className="text-ink-500 text-xs mt-1">Tasks</p>
          </div>
          <div className="text-center">
            <p className="font-mono text-amber-500 text-2xl font-medium">3</p>
            <p className="text-ink-500 text-xs mt-1">Priorities</p>
          </div>
          <div className="text-center">
            <p className="font-mono text-amber-500 text-2xl font-medium">1</p>
            <p className="text-ink-500 text-xs mt-1">Focus</p>
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-sm animate-fade-in">
          <div className="mb-8">
            <span className="font-mono text-amber-500 text-xs tracking-widest uppercase lg:hidden">Opus</span>
            <h1 className="font-display text-3xl text-ink-100 mt-2 mb-1">Sign in</h1>
            <p className="text-ink-400 text-sm">Enter your credentials to continue</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-ink-400 text-xs font-mono tracking-wider uppercase mb-2">Email</label>
              <input
                className="input-field"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label className="block text-ink-400 text-xs font-mono tracking-wider uppercase mb-2">Password</label>
              <input
                className="input-field"
                type="password"
                name="password"
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange}
                required
              />
            </div>
            <div className="pt-2">
              <button className="btn-primary" type="submit" disabled={loading}>
                {loading ? 'Signing in...' : 'Sign In →'}
              </button>
            </div>
          </form>

          <p className="text-ink-500 text-sm text-center mt-6">
            No account?{' '}
            <Link href="/register" className="text-amber-500 hover:text-amber-400 transition-colors">
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
