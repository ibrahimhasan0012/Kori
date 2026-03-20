import React, { useState } from 'react';
import { useWallets, useTransactions } from '../hooks/useData';
import { useAuth } from '../contexts/AuthContext';

export default function Dashboard() {
  const { user, profile } = useAuth();
  const { wallets, totalBalance, loading: walletsLoading } = useWallets();
  const { transactions, totalIncome, totalExpense, loading: txLoading } = useTransactions({ limit: 10 });
  const [period, setPeriod] = useState('Monthly');

  const name = profile?.full_name || user?.user_metadata?.full_name || 'there';

  const chartBars = [60, 45, 85, 30, 70, 55, 40];
  const chartDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      <section className="flex-1 p-10 overflow-y-auto">
        {/* Hero Greeting */}
        <div className="mb-8">
          <p className="text-on-surface-variant font-label text-sm mb-1">Welcome back, <span className="text-on-surface font-bold">{name}</span></p>
          <div className="flex items-baseline gap-4">
            <h1 className="text-5xl font-headline font-bold tracking-tight text-on-surface">
              {walletsLoading ? '...' : `৳ ${totalBalance.toLocaleString('en-BD', { minimumFractionDigits: 0 })}`}
            </h1>
            <span className="text-secondary font-label font-bold text-base flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">trending_up</span>
              Total Net Worth
            </span>
          </div>
        </div>

        {/* Income / Expense Cards */}
        <div className="grid grid-cols-2 gap-6 mb-8">
          <div className="glass-card p-6 rounded-3xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-secondary/10 transition-colors"></div>
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-secondary/10 rounded-2xl">
                <span className="material-symbols-outlined text-secondary">south_west</span>
              </div>
              <span className="text-on-surface-variant text-xs font-label">Monthly Income</span>
            </div>
            <h3 className="text-2xl font-headline font-bold text-on-surface">
              {txLoading ? '...' : `৳ ${totalIncome.toLocaleString()}`}
            </h3>
            <div className="mt-4 w-full h-1 bg-surface-container-high rounded-full overflow-hidden">
              <div className="h-full bg-secondary w-3/4"></div>
            </div>
          </div>
          <div className="glass-card p-6 rounded-3xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-primary/10 transition-colors"></div>
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-primary/10 rounded-2xl">
                <span className="material-symbols-outlined text-primary">north_east</span>
              </div>
              <span className="text-on-surface-variant text-xs font-label">Monthly Expense</span>
            </div>
            <h3 className="text-2xl font-headline font-bold text-on-surface">
              {txLoading ? '...' : `৳ ${totalExpense.toLocaleString()}`}
            </h3>
            <div className="mt-4 w-full h-1 bg-surface-container-high rounded-full overflow-hidden">
              <div className="h-full bg-primary w-2/5"></div>
            </div>
          </div>
        </div>

        {/* Spending Trend Chart */}
        <div className="glass-card p-8 rounded-[2rem]">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-xl font-headline font-bold text-on-surface">Spending Trend</h2>
              <p className="text-xs text-on-surface-variant mt-1">Your spending across all categories this month</p>
            </div>
            <div className="flex bg-surface-container-lowest p-1 rounded-xl">
              {['Monthly', 'Weekly'].map(p => (
                <button key={p} onClick={() => setPeriod(p)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-label transition-all ${period === p ? 'bg-surface-container-high text-on-surface font-bold' : 'text-on-surface-variant hover:text-on-surface'}`}>
                  {p}
                </button>
              ))}
            </div>
          </div>
          <div className="relative h-56 w-full flex items-end justify-between gap-4">
            {chartBars.map((h, i) => (
              <div key={i} className="flex-1 rounded-t-xl group relative flex items-end" style={{ height: `${h}%` }}>
                <div className="w-full bg-primary/20 h-full absolute bottom-0 rounded-t-xl border-t border-primary/40 group-hover:bg-primary/40 transition-colors"></div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-4">
            {chartDays.map(d => (
              <span key={d} className="flex-1 text-center text-[10px] font-label text-on-surface-variant uppercase tracking-widest">{d}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Right Sidebar */}
      <aside className="w-80 bg-surface-container-low p-8 border-l border-outline-variant/10 flex flex-col gap-8 overflow-y-auto">
        {/* Wallets Mini */}
        <div>
          <div className="flex justify-between items-center mb-5">
            <h3 className="font-headline font-bold text-on-surface">Wallets</h3>
            <a href="/wallets" className="text-xs text-primary font-bold hover:underline">View All</a>
          </div>
          {walletsLoading ? (
            <div className="space-y-3">
              {[1,2,3].map(i => <div key={i} className="h-16 bg-surface-container rounded-2xl animate-pulse"></div>)}
            </div>
          ) : wallets.length === 0 ? (
            <div className="text-center py-6 text-on-surface-variant text-sm font-label">No wallets yet.<br/>Go to Wallets to add one.</div>
          ) : (
            <div className="space-y-3">
              {wallets.slice(0, 3).map(w => (
                <div key={w.id} className="glass-card p-4 rounded-2xl flex items-center justify-between hover:bg-surface-bright/20 transition-all cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-surface-container-highest flex items-center justify-center">
                      <span className={`material-symbols-outlined text-${w.color || 'primary'}`}>{w.icon || 'account_balance_wallet'}</span>
                    </div>
                    <div>
                      <p className="text-sm font-bold font-headline text-on-surface">{w.name}</p>
                      <p className="text-[10px] text-on-surface-variant uppercase font-label">{w.type}</p>
                    </div>
                  </div>
                  <p className="text-sm font-bold text-on-surface">৳ {(w.balance || 0).toLocaleString()}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Transactions */}
        <div>
          <div className="flex justify-between items-center mb-5">
            <h3 className="font-headline font-bold text-on-surface">Recent</h3>
            <a href="/transactions" className="text-xs text-primary font-bold hover:underline">View All</a>
          </div>
          {txLoading ? (
            <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="h-14 bg-surface-container rounded-xl animate-pulse"></div>)}</div>
          ) : transactions.length === 0 ? (
            <div className="text-center py-6 text-on-surface-variant text-sm font-label">No transactions yet.</div>
          ) : (
            <div className="space-y-2">
              {transactions.slice(0, 5).map(tx => (
                <div key={tx.id} className="flex items-center justify-between py-2 border-b border-outline-variant/10 last:border-0">
                  <div>
                    <p className="text-sm font-label font-bold text-on-surface">{tx.title}</p>
                    <p className="text-[10px] text-on-surface-variant font-label">{tx.category}</p>
                  </div>
                  <p className={`text-sm font-bold font-label ${tx.type === 'income' ? 'text-secondary' : 'text-on-surface'}`}>
                    {tx.type === 'income' ? '+' : '-'}৳{tx.amount?.toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
