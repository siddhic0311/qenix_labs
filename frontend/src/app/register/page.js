'use client';

import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import Link from 'next/link';

export default function RegisterPage() {
  const { register } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) { toast.error('Password must be at least 6 characters'); return; }
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      toast.success('Account created');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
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
            Begin with<br />intention.<br />Finish with<br />precision.
          </p>
          <p className="text-ink-400 text-sm leading-relaxed max-w-xs">
            A task manager built for people who take their work seriously.
          </p>
        </div>
        <p className="text-ink-600 text-xs font-mono">Free forever. No noise.</p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-sm animate-fade-in">
          <div className="mb-8">
            <span className="font-mono text-amber-500 text-xs tracking-widest uppercase lg:hidden">Opus</span>
            <h1 className="font-display text-3xl text-ink-100 mt-2 mb-1">Create account</h1>
            <p className="text-ink-400 text-sm">Get started in seconds</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-ink-400 text-xs font-mono tracking-wider uppercase mb-2">Full Name</label>
              <input
                className="input-field"
                type="text"
                name="name"
                placeholder="John Doe"
                value={form.name}
                onChange={handleChange}
                required
                minLength={2}
              />
            </div>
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
                placeholder="Min. 6 characters"
                value={form.password}
                onChange={handleChange}
                required
                minLength={6}
              />
            </div>
            <div className="pt-2">
              <button className="btn-primary" type="submit" disabled={loading}>
                {loading ? 'Creating...' : 'Create Account →'}
              </button>
            </div>
          </form>

          <p className="text-ink-500 text-sm text-center mt-6">
            Already have an account?{' '}
            <Link href="/login" className="text-amber-500 hover:text-amber-400 transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
