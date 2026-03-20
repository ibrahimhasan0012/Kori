import React, { useState } from 'react';

const chartBars = [
  { height: '60%', label: 'Mon', value: '৳12k' },
  { height: '45%', label: 'Tue', value: '৳8.4k' },
  { height: '85%', label: 'Wed', value: '৳16k' },
  { height: '30%', label: 'Thu', value: '৳5k' },
  { height: '70%', label: 'Fri', value: '৳14k' },
  { height: '55%', label: 'Sat', value: '৳11k' },
  { height: '40%', label: 'Sun', value: '৳7.5k' },
];

const wallets = [
  { icon: 'payments', color: 'tertiary', bg: 'tertiary-container', name: 'Cash Wallet', sub: 'Liquid Balance', amount: '৳ 12,400' },
  { icon: 'account_balance', color: 'secondary', bg: 'secondary-container', name: 'Main Savings', sub: 'City Bank Ltd.', amount: '৳ 82,880' },
  { icon: 'work', color: 'primary', bg: 'primary-container', name: 'Business Fund', sub: 'Operational', amount: '৳ 50,000' },
];

export default function Dashboard() {
  const [period, setPeriod] = useState('Monthly');

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      {/* Main scroll area */}
      <section className="flex-1 p-10 overflow-y-auto">
        {/* Hero Stats */}
        <div className="mb-10">
          <p className="text-on-surface-variant font-label text-sm mb-2">Total Net Worth</p>
          <div className="flex items-baseline gap-4 mb-8">
            <h1 className="text-6xl font-headline font-bold tracking-tight text-on-surface">৳ 1,45,280</h1>
            <span className="text-secondary font-label font-bold text-lg flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">trending_up</span>
              12.5%
            </span>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {/* Income Card */}
            <div className="glass-card p-6 rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-secondary/10 transition-colors"></div>
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-secondary/10 rounded-2xl">
                  <span className="material-symbols-outlined text-secondary">south_west</span>
                </div>
                <span className="text-on-surface-variant text-xs font-label">Monthly Income</span>
              </div>
              <h3 className="text-2xl font-headline font-bold text-on-surface">৳ 45,000</h3>
              <div className="mt-4 w-full h-1 bg-surface-container-high rounded-full overflow-hidden">
                <div className="h-full bg-secondary w-3/4"></div>
              </div>
            </div>
            {/* Expense Card */}
            <div className="glass-card p-6 rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-primary/10 transition-colors"></div>
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-primary/10 rounded-2xl">
                  <span className="material-symbols-outlined text-primary">north_east</span>
                </div>
                <span className="text-on-surface-variant text-xs font-label">Monthly Expense</span>
              </div>
              <h3 className="text-2xl font-headline font-bold text-on-surface">৳ 18,240</h3>
              <div className="mt-4 w-full h-1 bg-surface-container-high rounded-full overflow-hidden">
                <div className="h-full bg-primary w-2/5"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Spending Trend Chart */}
        <div className="glass-card p-8 rounded-[2rem]" style={{ boxShadow: '0 40px 60px -5px rgba(255,181,160,0.08)' }}>
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-xl font-headline font-bold text-on-surface">Spending Trend</h2>
              <p className="text-xs text-on-surface-variant mt-1">Your spending across all categories this month</p>
            </div>
            <div className="flex bg-surface-container-lowest p-1 rounded-xl">
              {['Monthly', 'Weekly'].map(p => (
                <button
                  key={p}
                  onClick={() => setPeriod(p)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-label transition-all ${period === p ? 'bg-surface-container-high text-on-surface font-bold' : 'text-on-surface-variant hover:text-on-surface'}`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
          <div className="relative h-56 w-full flex items-end justify-between gap-4">
            {chartBars.map((bar, i) => (
              <div key={i} className="flex-1 rounded-t-xl group relative flex items-end justify-center" style={{ height: bar.height }}>
                <div className="w-full bg-primary/20 h-full absolute bottom-0 rounded-t-xl border-t border-primary/40 group-hover:bg-primary/40 transition-colors"></div>
                <span className="opacity-0 group-hover:opacity-100 absolute -top-8 text-[10px] font-label bg-primary text-on-primary px-2 py-1 rounded z-10">{bar.value}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-4">
            {chartBars.map(b => (
              <span key={b.label} className="flex-1 text-center text-[10px] font-label text-on-surface-variant uppercase tracking-widest">{b.label}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Right Sidebar Panel */}
      <aside className="w-80 bg-surface-container-low p-8 border-l border-outline-variant/10 flex flex-col gap-8 overflow-y-auto">
        {/* Quick Transfer */}
        <div>
          <div className="flex justify-between items-center mb-5">
            <h3 className="font-headline font-bold text-on-surface">Quick Transfer</h3>
            <button className="text-xs text-primary font-bold hover:underline">View All</button>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-1">
            {['Arif', 'Sara', 'Kabir'].map((name, i) => (
              <div key={name} className="flex-shrink-0 flex flex-col items-center gap-2 cursor-pointer group">
                <div className={`w-12 h-12 rounded-full border-2 ${i === 0 ? 'border-primary' : 'border-transparent group-hover:border-primary/50'} p-0.5 group-hover:scale-110 transition-transform overflow-hidden`}>
                  <div className="w-full h-full rounded-full bg-surface-container-highest flex items-center justify-center">
                    <span className="material-symbols-outlined text-on-surface-variant">person</span>
                  </div>
                </div>
                <span className="text-[10px] font-label text-on-surface-variant">{name}</span>
              </div>
            ))}
            <div className="flex-shrink-0 flex flex-col items-center gap-2">
              <button className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center hover:bg-surface-bright transition-colors">
                <span className="material-symbols-outlined text-primary">add</span>
              </button>
              <span className="text-[10px] font-label text-on-surface-variant">Add</span>
            </div>
          </div>
        </div>

        {/* Wallets Mini */}
        <div>
          <h3 className="font-headline font-bold text-on-surface mb-5">Wallets</h3>
          <div className="space-y-3">
            {wallets.map(w => (
              <div key={w.name} className="glass-card p-4 rounded-2xl flex items-center justify-between hover:bg-surface-bright/20 transition-all cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-surface-container-highest flex items-center justify-center">
                    <span className={`material-symbols-outlined text-${w.color}`}>{w.icon}</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold font-headline text-on-surface">{w.name}</p>
                    <p className="text-[10px] text-on-surface-variant uppercase font-label">{w.sub}</p>
                  </div>
                </div>
                <p className="text-sm font-bold text-on-surface">{w.amount}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Budget Goal Ring */}
        <div className="mt-auto">
          <div className="glass-card p-6 rounded-[2rem] text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-secondary/5 blur-3xl rounded-full translate-y-12"></div>
            <h3 className="font-headline font-bold text-on-surface mb-5 relative z-10">Budget Goal</h3>
            <div className="relative w-28 h-28 mx-auto mb-5 z-10">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 128 128">
                <circle className="text-surface-container-high" cx="64" cy="64" fill="transparent" r="56" stroke="currentColor" strokeWidth="8"></circle>
                <circle className="text-secondary" cx="64" cy="64" fill="transparent" r="56" stroke="currentColor"
                  strokeDasharray="351.86" strokeDashoffset="87.97" strokeWidth="8" strokeLinecap="round"></circle>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-headline font-bold text-on-surface">75%</span>
                <span className="text-[10px] font-label text-on-surface-variant">Saved</span>
              </div>
            </div>
            <p className="text-xs text-on-surface-variant px-4 relative z-10">You've saved <span className="text-secondary font-bold">৳ 7,500</span> more this month!</p>
            <button className="mt-4 w-full py-3 bg-surface-container-high rounded-xl text-xs font-label text-on-surface font-bold hover:bg-surface-bright transition-colors relative z-10">Adjust Goal</button>
          </div>
        </div>
      </aside>
    </div>
  );
}
