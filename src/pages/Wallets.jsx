import React from 'react';

const walletCards = [
  { name: 'Main Savings', sub: 'City Bank Ltd — Savings Account', balance: '৳ 82,880', icon: 'account_balance', color: 'secondary', change: '+৳ 1,240 this month', positive: true },
  { name: 'Business Fund', sub: 'Commercial Operations & Tax', balance: '৳ 50,000', icon: 'work', color: 'primary', change: '-৳ 8,000 this week', positive: false },
  { name: 'Cash in Hand', sub: 'Physical Liquid Balance', balance: '৳ 47,730', icon: 'payments', color: 'tertiary', change: '-৳ 3,200 today', positive: false },
];

const recentActivity = [
  { name: 'Uniqlo Bangladesh', sub: 'Apparel & Lifestyle • 2:45 PM', amount: '-৳ 4,200', wallet: 'Cash Wallet', positive: false },
  { name: 'Interest Credit', sub: 'Automated Yield • Yesterday', amount: '+৳ 1,240', wallet: 'Savings', positive: true },
  { name: 'The Grove Bistro', sub: 'Dining Out • Oct 24', amount: '-৳ 2,150', wallet: 'Cash Wallet', positive: false },
];

export default function Wallets() {
  return (
    <div className="flex h-[calc(100vh-4rem)]">
      <section className="flex-1 p-10 overflow-y-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-headline font-bold text-on-surface">Wallets</h1>
          <p className="text-sm text-on-surface-variant mt-1">Your Financial Core — manage your liquid assets with molten precision.</p>
        </div>

        {/* Total Combined Balance */}
        <div className="glass-card p-8 rounded-[2rem] mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/5 rounded-full -mr-32 -mt-32 blur-2xl"></div>
          <p className="text-xs font-label uppercase tracking-widest text-on-surface-variant mb-2">Total Combined Balance</p>
          <h2 className="text-5xl font-headline font-bold tracking-tight text-on-surface mb-4">৳ 1,80,610<span className="text-on-surface-variant/40 text-2xl">.00</span></h2>
          <div className="flex gap-6">
            <div>
              <p className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant mb-1">3 Connected Wallets</p>
              <p className="text-xs text-secondary font-bold">Real-time BDT conversions applied</p>
            </div>
          </div>
        </div>

        {/* Wallet Cards Grid */}
        <div className="grid grid-cols-3 gap-5 mb-8">
          {walletCards.map(w => (
            <div key={w.name} className="glass-card p-6 rounded-3xl relative overflow-hidden group hover:scale-[1.02] transition-transform cursor-pointer">
              <div className={`absolute top-0 right-0 w-24 h-24 bg-${w.color}/5 rounded-full -mr-12 -mt-12 blur-xl group-hover:scale-150 transition-transform`}></div>
              <div className="flex justify-between items-start mb-6">
                <div className={`w-12 h-12 rounded-2xl bg-${w.color}/10 flex items-center justify-center`}>
                  <span className={`material-symbols-outlined text-${w.color}`}>{w.icon}</span>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant/30 hover:text-on-surface-variant cursor-pointer transition-colors">more_horiz</span>
              </div>
              <h3 className="font-headline font-bold text-on-surface mb-1">{w.name}</h3>
              <p className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant/60 mb-4">{w.sub}</p>
              <p className="text-2xl font-headline font-bold text-on-surface">{w.balance}</p>
              <p className={`text-xs font-label mt-2 ${w.positive ? 'text-secondary' : 'text-primary'}`}>{w.change}</p>
            </div>
          ))}
        </div>

        {/* Recent Activity */}
        <div>
          <div className="flex justify-between items-center mb-5">
            <h3 className="font-headline font-bold text-on-surface">Recent Activity</h3>
            <button className="text-xs text-primary font-bold hover:underline font-label">View All</button>
          </div>
          <div className="space-y-3">
            {recentActivity.map((a, i) => (
              <div key={i} className="glass-card p-4 rounded-2xl flex items-center justify-between hover:bg-surface-container-high/30 transition-all cursor-pointer">
                <div>
                  <p className="font-headline font-bold text-on-surface text-sm">{a.name}</p>
                  <p className="text-xs text-on-surface-variant/60 font-label">{a.sub}</p>
                </div>
                <div className="text-right">
                  <p className={`font-headline font-bold text-sm ${a.positive ? 'text-secondary' : 'text-on-surface'}`}>{a.amount}</p>
                  <p className="text-[10px] text-on-surface-variant font-label">{a.wallet}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Right Panel — Quick Transfer */}
      <aside className="w-72 bg-surface-container-low p-8 border-l border-outline-variant/10 overflow-y-auto">
        <h3 className="font-headline font-bold text-on-surface mb-6">Quick Transfer</h3>
        <div className="glass-card p-5 rounded-2xl mb-6">
          <label className="block text-[10px] font-label uppercase tracking-widest text-on-surface-variant mb-2">Amount (BDT)</label>
          <input type="text" placeholder="৳ 0.00" className="w-full bg-transparent text-2xl font-headline font-bold text-on-surface outline-none border-b border-outline-variant/20 pb-2 focus:border-primary transition-colors" />
        </div>
        <div className="space-y-3 mb-6">
          <p className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant">Recent Contacts</p>
          {['Arif H.', 'Sara K.', 'Kabir U.'].map((name, i) => (
            <div key={name} className="flex items-center justify-between p-3 rounded-xl bg-surface-container hover:bg-surface-container-high transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center">
                  <span className="material-symbols-outlined text-sm text-on-surface-variant">person</span>
                </div>
                <span className="text-sm font-label text-on-surface">{name}</span>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant/40 text-sm">chevron_right</span>
            </div>
          ))}
        </div>
        <button className="w-full molten-gradient text-on-primary font-bold py-3 rounded-xl font-label text-sm">Send Money</button>

        <div className="mt-8 glass-card p-5 rounded-2xl">
          <div className="flex items-center gap-2 mb-2">
            <span className="material-symbols-outlined text-tertiary text-sm">tips_and_updates</span>
            <h4 className="font-headline font-bold text-on-surface text-sm">Smart Vault</h4>
          </div>
          <p className="text-xs text-on-surface-variant font-label leading-relaxed">Automate recurring transfers and bill payments with Kori's Smart Vault.</p>
        </div>
      </aside>
    </div>
  );
}
