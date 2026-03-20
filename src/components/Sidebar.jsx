import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const navItems = [
  { to: '/', icon: 'dashboard', label: 'Dashboard', exact: true },
  { to: '/transactions', icon: 'receipt_long', label: 'Transactions' },
  { to: '/wallets', icon: 'account_balance_wallet', label: 'Wallets' },
  { to: '/insights', icon: 'insights', label: 'Insights' },
  { to: '/reports', icon: 'analytics', label: 'Reports' },
  { to: '/budgeting', icon: 'payments', label: 'Budgeting' },
  { to: '/calendar', icon: 'calendar_today', label: 'Calendar' },
  { to: '/settings', icon: 'settings', label: 'Settings' },
];

export default function Sidebar() {
  const { signOut, profile, user } = useAuth();
  const navigate = useNavigate();
  const name = profile?.full_name || user?.user_metadata?.full_name || 'User';
  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  return (
    <nav className="h-screen w-64 fixed left-0 top-0 flex flex-col bg-[#131313] py-6 border-r border-[#5b4139]/15 z-50">
      <div className="px-8 mb-8">
        <span className="text-2xl font-headline font-bold tracking-tighter text-primary">Kori</span>
        <p className="text-[10px] font-label tracking-widest uppercase text-on-surface-variant/50 mt-1">Titanium Tier</p>
      </div>

      <div className="flex-1 space-y-1 overflow-y-auto">
        {navItems.map(({ to, icon, label, exact }) => (
          <NavLink key={to} to={to} end={exact}
            className={({ isActive }) =>
              `flex items-center gap-3 px-6 py-3 transition-all duration-200 font-label text-sm
              ${isActive
                ? 'bg-secondary-container/20 text-secondary border-l-4 border-secondary font-bold'
                : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface border-l-4 border-transparent'}`
            }
          >
            <span className="material-symbols-outlined text-xl">{icon}</span>
            <span>{label}</span>
          </NavLink>
        ))}
      </div>

      {/* User Profile & Sign Out */}
      <div className="px-6 mt-4 space-y-3">
        <div className="flex items-center gap-3 px-2 py-2">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
            <span className="text-primary font-bold text-xs font-headline">{initials}</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-on-surface font-headline truncate">{name}</p>
            <p className="text-[9px] text-on-surface-variant font-label truncate">{user?.email}</p>
          </div>
        </div>

        <button
          onClick={handleSignOut}
          className="w-full flex items-center justify-center gap-2 py-2.5 bg-surface-container rounded-xl text-xs font-label font-bold text-on-surface-variant hover:text-error hover:bg-error/10 transition-all"
        >
          <span className="material-symbols-outlined text-sm">logout</span>
          Sign Out
        </button>

        <button className="w-full molten-gradient text-on-primary font-bold py-3 rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-transform duration-200 shadow-lg shadow-primary/20">
          <span className="material-symbols-outlined text-sm">add</span>
          <span className="font-label text-xs uppercase tracking-wider">Add Transaction</span>
        </button>
      </div>
    </nav>
  );
}
