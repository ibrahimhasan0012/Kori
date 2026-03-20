import React from 'react';
import { NavLink } from 'react-router-dom';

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
  return (
    <nav className="h-screen w-64 fixed left-0 top-0 flex flex-col bg-[#131313] py-8 border-r border-[#5b4139]/15 z-50">
      <div className="px-8 mb-10">
        <span className="text-2xl font-headline font-bold tracking-tighter text-primary">Kori</span>
        <p className="text-[10px] font-label tracking-widest uppercase text-on-surface-variant/50 mt-1">Titanium Tier</p>
      </div>

      <div className="flex-1 space-y-1 overflow-y-auto">
        {navItems.map(({ to, icon, label, exact }) => (
          <NavLink
            key={to}
            to={to}
            end={exact}
            className={({ isActive }) =>
              `flex items-center gap-3 px-6 py-3 transition-all duration-200 font-label text-sm
              ${isActive
                ? 'bg-secondary-container/20 text-secondary border-l-4 border-secondary font-bold'
                : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface border-l-4 border-transparent'
              }`
            }
          >
            <span className="material-symbols-outlined text-xl">{icon}</span>
            <span>{label}</span>
          </NavLink>
        ))}
      </div>

      <div className="px-6 mt-6">
        <button className="w-full molten-gradient text-on-primary font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-transform duration-200 shadow-lg shadow-primary/20">
          <span className="material-symbols-outlined text-sm">add</span>
          <span className="font-label text-xs uppercase tracking-wider">Add Transaction</span>
        </button>
      </div>
    </nav>
  );
}
