import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

export default function Register() {
  const { signUp, signInWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) return setError('Passwords do not match.');
    if (form.password.length < 8) return setError('Password must be at least 8 characters.');
    setLoading(true);
    const { error } = await signUp({ email: form.email, password: form.password, fullName: form.fullName });
    setLoading(false);
    if (error) setError(error.message);
    else navigate('/onboarding');
  };

  const handleGoogle = async () => {
    const { error } = await signInWithGoogle();
    if (error) setError(error.message);
  };

  const field = (key, label, type = 'text', placeholder = '') => (
    <div>
      <label className="block text-[10px] font-label uppercase tracking-widest text-on-surface-variant mb-2">{label}</label>
      <input
        type={type}
        value={form[key]}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        required
        placeholder={placeholder}
        className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded-xl px-4 py-3 text-sm font-label text-on-surface placeholder:text-on-surface-variant/30 focus:outline-none focus:ring-1 focus:ring-primary/40 transition-all"
      />
    </div>
  );

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/3 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-1/3 left-1/4 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[80px]"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-headline font-bold tracking-tighter text-primary mb-1">Kori</h1>
          <p className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant/50">Titanium Expense Tracker</p>
        </div>

        <div className="glass-card p-8 rounded-[2rem]" style={{ border: '1px solid rgba(91,65,57,0.2)' }}>
          <h2 className="text-xl font-headline font-bold text-on-surface mb-1">Create your account</h2>
          <p className="text-sm text-on-surface-variant font-label mb-8">Join thousands managing wealth smarter</p>

          {error && (
            <div className="bg-error/10 border border-error/20 text-error text-sm font-label px-4 py-3 rounded-xl mb-6">
              {error}
            </div>
          )}

          <button
            onClick={handleGoogle}
            className="w-full flex items-center justify-center gap-3 py-3 bg-surface-container-high hover:bg-surface-bright border border-outline-variant/20 rounded-xl font-label text-sm text-on-surface font-bold transition-all mb-6 active:scale-95"
          >
            <svg width="18" height="18" viewBox="0 0 48 48">
              <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C12.955 4 4 12.955 4 24s8.955 20 20 20s20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"/>
              <path fill="#FF3D00" d="m6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C16.318 4 9.656 8.337 6.306 14.691z"/>
              <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"/>
              <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002l6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"/>
            </svg>
            Continue with Google
          </button>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-outline-variant/20"></div>
            <span className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant/40">or</span>
            <div className="flex-1 h-px bg-outline-variant/20"></div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {field('fullName', 'Full Name', 'text', 'Zubair Ahmed')}
            {field('email', 'Email', 'email', 'you@example.com')}
            {field('password', 'Password', 'password', '8+ characters')}
            {field('confirm', 'Confirm Password', 'password', 'Repeat password')}

            <button
              type="submit"
              disabled={loading}
              className="w-full molten-gradient text-on-primary font-headline font-bold py-3.5 rounded-xl transition-all active:scale-95 disabled:opacity-60 mt-2"
            >
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <p className="text-center text-sm font-label text-on-surface-variant mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-primary font-bold hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
