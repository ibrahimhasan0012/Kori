import React from 'react';

const budgets = [
  { label: 'Food & Dining', icon: 'restaurant', color: 'secondary', spent: 9270, total: 12000, pct: 77 },
  { label: 'Rent & Utilities', icon: 'home', color: 'primary', spent: 22000, total: 25000, pct: 88 },
  { label: 'Entertainment', icon: 'theater_comedy', color: 'tertiary', spent: 3200, total: 5000, pct: 64 },
  { label: 'Shopping', icon: 'shopping_bag', color: 'error', spent: 8100, total: 10000, pct: 81 },
];

const upcomingBills = [
  { name: 'Fiber Internet', when: 'In 2 days', amount: '৳2,500', icon: 'wifi' },
  { name: 'Netflix Ultra', when: 'In 5 days', amount: '৳1,100', icon: 'play_circle' },
  { name: 'Kori Fitness Hub', when: 'In 14 days', amount: '৳4,000', icon: 'fitness_center' },
];

export default function Budgeting() {
  return (
    <div className="flex h-[calc(100vh-4rem)]">
      <section className="flex-1 p-10 overflow-y-auto">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-headline font-bold text-on-surface">My Monthly Pulse</h1>
            <p className="text-sm text-on-surface-variant mt-1">Managing the titanium flow of your wealth.</p>
          </div>
          <button className="molten-gradient text-on-primary font-label text-xs font-bold px-5 py-2.5 rounded-full flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">add</span>
            New Budget
          </button>
        </div>

        <div className="grid grid-cols-2 gap-5 mb-8">
          {budgets.map(b => (
            <div key={b.label} className="glass-card p-6 rounded-3xl">
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center">
                  <span className="material-symbols-outlined text-on-surface-variant">{b.icon}</span>
                </div>
                <span className={`text-sm font-bold font-label ${b.pct > 85 ? 'text-error' : 'text-secondary'}`}>{b.pct}%</span>
              </div>
              <h3 className="font-headline font-bold text-on-surface mb-1">{b.label}</h3>
              <p className="text-xs font-label text-on-surface-variant mb-4">৳ {b.spent.toLocaleString()} / ৳ {b.total.toLocaleString()}</p>
              <div className="h-2 bg-surface-container-high rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${b.pct > 85 ? 'bg-error' : 'bg-secondary'}`} style={{ width: `${b.pct}%` }}></div>
              </div>
              <p className="text-[10px] font-label text-on-surface-variant mt-2">৳ {(b.total - b.spent).toLocaleString()} remaining</p>
            </div>
          ))}
        </div>

        <div className="glass-card p-6 rounded-2xl flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
            <span className="material-symbols-outlined text-secondary">bolt</span>
          </div>
          <div>
            <h3 className="font-headline font-bold text-on-surface mb-1">Spending Velocity</h3>
            <p className="text-sm text-on-surface-variant font-label">Switching to annual billing on Spotify could save you <span className="text-secondary font-bold">৳1,200/yr</span>.</p>
          </div>
        </div>
      </section>

      <aside className="w-72 bg-surface-container-low p-8 border-l border-outline-variant/10 overflow-y-auto">
        <h3 className="font-headline font-bold text-on-surface mb-6">Upcoming Bills</h3>
        <div className="space-y-4 mb-8">
          {upcomingBills.map(b => (
            <div key={b.name} className="glass-card p-4 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center">
                  <span className="material-symbols-outlined text-on-surface-variant text-sm">{b.icon}</span>
                </div>
                <div>
                  <p className="text-sm font-bold font-headline text-on-surface">{b.name}</p>
                  <p className="text-[10px] font-label text-on-surface-variant">{b.when}</p>
                </div>
              </div>
              <p className="text-sm font-bold text-on-surface">{b.amount}</p>
            </div>
          ))}
        </div>
        <div className="glass-card p-5 rounded-2xl">
          <div className="flex items-center gap-2 mb-3">
            <span className="material-symbols-outlined text-tertiary text-sm">auto_fix_high</span>
            <h4 className="font-headline font-bold text-on-surface text-sm">Smart-Vault</h4>
          </div>
          <p className="text-xs text-on-surface-variant font-label leading-relaxed mb-4">Let Kori handle recurring bills automatically with Titanium Smart-Vault.</p>
          <button className="w-full py-2.5 bg-tertiary/20 text-tertiary font-label text-xs font-bold rounded-xl hover:bg-tertiary/30 transition-colors">Enable Smart-Vault</button>
        </div>
      </aside>
    </div>
  );
}
