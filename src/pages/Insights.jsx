import React from 'react';

const monthlyData = [
  { month: 'May', height: 40 },
  { month: 'Jun', height: 60 },
  { month: 'Jul', height: 45 },
  { month: 'Aug', height: 80 },
  { month: 'Sep', height: 55 },
  { month: 'Oct', height: 70 },
];

const categoryData = [
  { label: 'Rent & Utilities', pct: 35, color: 'bg-primary' },
  { label: 'Food & Dining', pct: 22, color: 'bg-secondary' },
  { label: 'Transport', pct: 12, color: 'bg-tertiary' },
  { label: 'Shopping', pct: 18, color: 'bg-error' },
  { label: 'Subscriptions', pct: 8, color: 'bg-on-surface-variant' },
  { label: 'Freelance', pct: 5, color: 'bg-primary-fixed' },
];

const suggestions = [
  { icon: 'trending_down', color: 'text-secondary', title: 'Debt Reduction', desc: 'Credit card utilization dropped by 15% this month. Maintain current pace.' },
  { icon: 'savings', color: 'text-tertiary', title: 'Savings Milestone', desc: "You've reached 85% of your 'Emergency Fund' goal. ৳ 42,000 to go." },
  { icon: 'lightbulb', color: 'text-primary', title: 'Smart Suggestion', desc: 'Investing ৳ 5,000 extra in Mutual Funds could increase 5-year yield by 8%.' },
];

export default function Insights() {
  return (
    <div className="flex h-[calc(100vh-4rem)]">
      <section className="flex-1 p-10 overflow-y-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-headline font-bold text-on-surface">Spending Intelligence</h1>
          <p className="text-sm text-on-surface-variant mt-1">Your financial ecosystem is expanding. Net worth grew by 12.4% this quarter.</p>
        </div>

        {/* Total Balance Hero */}
        <div className="glass-card p-8 rounded-[2rem] mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-secondary/10 rounded-full -mr-24 -mt-24 blur-2xl"></div>
          <p className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant mb-2">Total Balance</p>
          <h2 className="text-5xl font-headline font-bold tracking-tight text-on-surface mb-4">৳ 8,42,500</h2>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary text-sm">trending_up</span>
            <p className="text-sm font-label text-secondary font-bold">Projected YOY +24.5%</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {/* Monthly Momentum */}
          <div className="glass-card p-6 rounded-3xl">
            <h3 className="font-headline font-bold text-on-surface mb-1">Monthly Momentum</h3>
            <p className="text-xs text-on-surface-variant mb-6">Spending trends over the last 6 months</p>
            <div className="flex items-end gap-3 h-32">
              {monthlyData.map(d => (
                <div key={d.month} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full bg-primary/20 rounded-t-lg hover:bg-primary/40 transition-colors cursor-pointer" style={{ height: `${d.height}%` }}></div>
                  <span className="text-[9px] font-label text-on-surface-variant uppercase">{d.month}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Category Split */}
          <div className="glass-card p-6 rounded-3xl">
            <h3 className="font-headline font-bold text-on-surface mb-5">Category Split</h3>
            <div className="space-y-3">
              {categoryData.map(c => (
                <div key={c.label}>
                  <div className="flex justify-between mb-1">
                    <span className="text-xs font-label text-on-surface">{c.label}</span>
                    <span className="text-xs font-label text-on-surface-variant">{c.pct}%</span>
                  </div>
                  <div className="h-1.5 bg-surface-container-high rounded-full overflow-hidden">
                    <div className={`h-full ${c.color} rounded-full`} style={{ width: `${c.pct}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Smart Suggestions Sidebar */}
      <aside className="w-80 bg-surface-container-low p-8 border-l border-outline-variant/10 flex flex-col gap-6 overflow-y-auto">
        <h3 className="font-headline font-bold text-on-surface">AI Insights</h3>
        {suggestions.map((s, i) => (
          <div key={i} className="glass-card p-5 rounded-2xl">
            <div className="flex items-center gap-2 mb-2">
              <span className={`material-symbols-outlined text-sm ${s.color}`}>{s.icon}</span>
              <h4 className="font-headline font-bold text-on-surface text-sm">{s.title}</h4>
            </div>
            <p className="text-xs text-on-surface-variant font-label leading-relaxed">{s.desc}</p>
          </div>
        ))}

        <div className="mt-auto glass-card p-6 rounded-2xl text-center">
          <span className="material-symbols-outlined text-tertiary text-3xl mb-3 block">auto_graph</span>
          <h4 className="font-headline font-bold text-on-surface mb-2">Net Worth Velocity</h4>
          <p className="text-4xl font-headline font-bold text-secondary">+24.5%</p>
          <p className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant mt-1">Projected YOY growth</p>
        </div>
      </aside>
    </div>
  );
}
