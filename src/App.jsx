import React, { useState } from 'react';
import { Plus, Home, PieChart, User, ArrowUpRight, ArrowDownRight, Search } from 'lucide-react';
import './index.css';

const transactions = [
  { id: 1, title: 'Spotify Premium', category: 'Entertainment', amount: 120, type: 'expense', date: 'Today, 2:40 PM' },
  { id: 2, title: 'Freelance Design', category: 'Income', amount: 15400, type: 'income', date: 'Yesterday, 10:00 AM' },
  { id: 3, title: 'Groceries', category: 'Food', amount: 840, type: 'expense', date: 'Oct 23, 6:30 PM' },
  { id: 4, title: 'Uber Ride', category: 'Transport', amount: 320, type: 'expense', date: 'Oct 22, 9:15 AM' }
];

function App() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="app-container" style={{ minHeight: '100vh', paddingBottom: '100px', padding: '1.5rem' }}>
      
      {/* Header / Hero Section */}
      <header className="flex col justify-between" style={{ marginTop: '2rem', marginBottom: '3rem' }}>
        <p className="label-sm" style={{ color: 'var(--on-surface-variant)' }}>Total Balance</p>
        <div className="flex justify-between items-center" style={{ marginTop: '0.5rem' }}>
          <h1 className="display-lg">৳ 42,500<span style={{ color: 'var(--on-surface-variant)', fontSize: '2rem' }}>.00</span></h1>
          <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-full)', backgroundColor: 'var(--surface-container-highest)', display: 'flex', alignItems: 'center', justifyContent: 'center' }} className="ghost-border">
            <Search size={20} color="var(--on-surface)" />
          </div>
        </div>
      </header>

      {/* Action Chips */}
      <div className="flex gap-4" style={{ marginBottom: '2.5rem', overflowX: 'auto', paddingBottom: '1rem', msOverflowStyle: 'none', scrollbarWidth: 'none' }}>
        <button className="btn btn-primary ambient-shadow" style={{ flexShrink: 0, gap: '0.5rem' }}>
          <Plus size={18} /> Add Record
        </button>
        <button className="btn btn-secondary" style={{ flexShrink: 0, gap: '0.5rem' }}>
          <ArrowDownRight size={18} color="var(--primary)" /> Receive
        </button>
        <button className="btn btn-secondary" style={{ flexShrink: 0, gap: '0.5rem' }}>
          <ArrowUpRight size={18} color="var(--secondary)" /> Send
        </button>
      </div>

      {/* Insights Section */}
      <section style={{ marginBottom: '3rem' }}>
        <h2 className="headline-sm" style={{ marginBottom: '1.5rem' }}>Monthly Overview</h2>
        <div className="flex gap-4">
          <div className="card glass-surface ghost-border" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <p className="label-sm" style={{ color: 'var(--on-surface-variant)' }}>Income</p>
            <p className="headline-sm" style={{ color: 'var(--primary-dim)' }}>+৳ 55,200</p>
          </div>
          <div className="card glass-surface ghost-border" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <p className="label-sm" style={{ color: 'var(--on-surface-variant)' }}>Expenses</p>
            <p className="headline-sm" style={{ color: 'var(--secondary)' }}>-৳ 12,700</p>
          </div>
        </div>
      </section>

      {/* Recent Transactions */}
      <section>
        <div className="flex justify-between items-center" style={{ marginBottom: '1.5rem' }}>
          <h2 className="headline-sm">Recent Activity</h2>
          <button style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 600, fontSize: '0.875rem' }}>View All</button>
        </div>
        
        <div className="flex col gap-4">
          {transactions.map((t, i) => (
            <div key={t.id} className="flex justify-between items-center" style={{ 
              padding: '1.25rem', 
              backgroundColor: i % 2 === 0 ? 'var(--surface-container-low)' : 'var(--surface-container-lowest)',
              borderRadius: 'var(--radius-lg)'
            }}>
              <div className="flex items-center gap-4">
                <div style={{
                  width: 48, height: 48, 
                  borderRadius: 'var(--radius-md)', 
                  backgroundColor: t.type === 'income' ? 'rgba(0, 227, 253, 0.1)' : 'rgba(255, 108, 149, 0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  {t.type === 'income' ? <ArrowDownRight color="var(--primary)" size={20} /> : <ArrowUpRight color="var(--secondary)" size={20} />}
                </div>
                <div>
                  <p className="body-md" style={{ fontWeight: 600, marginBottom: '0.25rem' }}>{t.title}</p>
                  <p className="label-sm" style={{ color: 'var(--on-surface-variant)' }}>{t.category} • {t.date}</p>
                </div>
              </div>
              <p className="body-md" style={{ fontWeight: 600, color: t.type === 'income' ? 'var(--primary)' : 'var(--on-surface)' }}>
                {t.type === 'income' ? '+' : '-'}৳ {t.amount}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Navigation */}
      <nav style={{ 
        position: 'fixed', bottom: 0, left: 0, right: 0, 
        padding: '1.5rem 2rem', 
        display: 'flex', justifyContent: 'space-between', 
        backgroundColor: 'rgba(9, 19, 40, 0.8)', 
        backdropFilter: 'blur(30px)', 
        WebkitBackdropFilter: 'blur(30px)',
        borderTop: '1px solid rgba(64, 72, 93, 0.2)',
        borderRadius: 'var(--radius-xl) var(--radius-xl) 0 0',
        zIndex: 10
      }}>
        <button className="flex col items-center" style={{ background: 'none', border: 'none', color: activeTab === 'home' ? 'var(--primary)' : 'var(--on-surface-variant)', gap: '0.25rem' }} onClick={() => setActiveTab('home')}>
          <Home size={24} />
          {activeTab === 'home' && <div style={{ width: 4, height: 4, borderRadius: '50%', backgroundColor: 'var(--primary)' }}></div>}
        </button>
        <button className="flex col items-center" style={{ background: 'none', border: 'none', color: activeTab === 'insights' ? 'var(--primary)' : 'var(--on-surface-variant)', gap: '0.25rem' }} onClick={() => setActiveTab('insights')}>
          <PieChart size={24} />
          {activeTab === 'insights' && <div style={{ width: 4, height: 4, borderRadius: '50%', backgroundColor: 'var(--primary)' }}></div>}
        </button>
        <button className="flex col items-center" style={{ background: 'none', border: 'none', color: activeTab === 'profile' ? 'var(--primary)' : 'var(--on-surface-variant)', gap: '0.25rem' }} onClick={() => setActiveTab('profile')}>
          <User size={24} />
          {activeTab === 'profile' && <div style={{ width: 4, height: 4, borderRadius: '50%', backgroundColor: 'var(--primary)' }}></div>}
        </button>
      </nav>

    </div>
  );
}

export default App;
