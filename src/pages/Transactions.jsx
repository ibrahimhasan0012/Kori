import React, { useState } from 'react';

const transactions = [
  { id: 1, name: 'Sushi Ichiba', sub: 'Dinner with client • Food', amount: '-৳ 3,850', icon: 'restaurant', color: 'text-primary', date: 'Today, 8:30 PM' },
  { id: 2, name: 'Upwork Global', sub: 'UI Design Project • Freelance', amount: '+৳ 24,000', icon: 'work', color: 'text-secondary', date: 'Today, 2:15 PM' },
  { id: 3, name: 'Uber Technologies', sub: 'Commute to office • Transport', amount: '-৳ 420', icon: 'directions_car', color: 'text-on-surface-variant', date: 'Yesterday, 9:10 AM' },
  { id: 4, name: 'Green Tower Mgmt.', sub: 'Monthly Installment • Rent', amount: '-৳ 22,000', icon: 'home', color: 'text-primary', date: 'Oct 1, 12:00 PM' },
  { id: 5, name: 'Apple Store', sub: 'iCloud Subscription • Subscription', amount: '-৳ 350', icon: 'cloud', color: 'text-on-surface-variant', date: 'Sep 30, 4:00 AM' },
  { id: 6, name: 'Daraz Bangladesh', sub: 'Online Shopping • Retail', amount: '-৳ 1,290', icon: 'shopping_bag', color: 'text-primary', date: 'Sep 28, 11:20 AM' },
  { id: 7, name: 'BRAC Bank Interest', sub: 'Savings Interest Credit', amount: '+৳ 2,180', icon: 'account_balance', color: 'text-secondary', date: 'Sep 25, 9:00 AM' },
];

const categories = ['All', 'Food', 'Transport', 'Shopping', 'Freelance', 'Rent', 'Subscription'];

export default function Transactions() {
  const [activeCategory, setActiveCategory] = useState('All');

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      <section className="flex-1 p-10 overflow-y-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-headline font-bold text-on-surface">Transactions</h1>
            <p className="text-sm text-on-surface-variant mt-1">History & Activity — tracking your molten gold flow.</p>
          </div>
          <button className="molten-gradient text-on-primary font-label text-xs font-bold px-5 py-2.5 rounded-full flex items-center gap-2 shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined text-sm">download</span>
            Export
          </button>
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 mb-8 flex-wrap">
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setActiveCategory(c)}
              className={`px-4 py-2 rounded-full text-xs font-label font-bold transition-all ${activeCategory === c ? 'bg-secondary text-on-secondary' : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'}`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Budget Progress bar */}
        <div className="glass-card p-5 rounded-2xl mb-8">
          <div className="flex justify-between items-center mb-3">
            <p className="text-sm font-label text-on-surface-variant">You've spent <span className="text-on-surface font-bold">৳ 45,200</span> of your ৳ 58,000 monthly target.</p>
            <span className="text-xs font-bold text-secondary">78%</span>
          </div>
          <div className="h-1.5 bg-surface-container-high rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-secondary to-primary w-[78%] rounded-full"></div>
          </div>
        </div>

        {/* Transaction List */}
        <div className="space-y-3">
          {transactions.map(tx => (
            <div key={tx.id} className="glass-card p-5 rounded-2xl flex items-center justify-between hover:bg-surface-container-high/30 transition-all cursor-pointer group">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-surface-container-high flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className={`material-symbols-outlined ${tx.color}`}>{tx.icon}</span>
                </div>
                <div>
                  <p className="font-headline font-bold text-on-surface text-sm">{tx.name}</p>
                  <p className="text-xs text-on-surface-variant/60 font-label">{tx.sub}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-headline font-bold text-sm ${tx.amount.startsWith('+') ? 'text-secondary' : 'text-on-surface'}`}>{tx.amount}</p>
                <p className="text-[10px] text-on-surface-variant font-label">{tx.date}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Right panel */}
      <aside className="w-72 bg-surface-container-low p-8 border-l border-outline-variant/10 overflow-y-auto">
        <h3 className="font-headline font-bold text-on-surface mb-6">Category Split</h3>
        <div className="space-y-5">
          {[
            { label: 'Rent & Utilities', pct: 48, color: 'bg-primary', amount: '৳22,000' },
            { label: 'Food & Dining', pct: 20, color: 'bg-secondary', amount: '৳9,270' },
            { label: 'Freelance Income', pct: 52, color: 'bg-tertiary', amount: '+৳24,000' },
            { label: 'Transport', pct: 9, color: 'bg-on-surface-variant', amount: '৳4,200' },
            { label: 'Subscriptions', pct: 4, color: 'bg-error', amount: '৳1,840' },
          ].map(cat => (
            <div key={cat.label}>
              <div className="flex justify-between mb-1.5">
                <span className="text-xs font-label text-on-surface">{cat.label}</span>
                <span className="text-xs font-label text-on-surface-variant">{cat.amount}</span>
              </div>
              <div className="h-1.5 bg-surface-container-high rounded-full overflow-hidden">
                <div className={`h-full ${cat.color} rounded-full`} style={{ width: `${cat.pct}%` }}></div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 glass-card p-5 rounded-2xl">
          <h4 className="font-headline font-bold text-on-surface text-sm mb-3">Smart Tip</h4>
          <p className="text-xs text-on-surface-variant font-label leading-relaxed">Switching to annual billing on your subscriptions could save you <span className="text-secondary font-bold">৳ 4,200/yr</span>.</p>
        </div>
      </aside>
    </div>
  );
}
