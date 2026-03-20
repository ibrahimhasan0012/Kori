import React, { useState } from 'react';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const calendarDays = [
  { day: 1 }, { day: 2 }, { day: 3 }, { day: 4 }, { day: 5 },
  { day: 6 }, { day: 7 }, { day: 8 }, { day: 9 }, { day: 10, event: true, label: 'Internet Bill', color: 'bg-primary' },
  { day: 11 }, { day: 12 }, { day: 13 }, { day: 14 }, { day: 15, event: true, label: 'Car Loan', color: 'bg-secondary' },
  { day: 16 }, { day: 17 }, { day: 18 }, { day: 19 }, { day: 20 },
  { day: 21 }, { day: 22 }, { day: 23 }, { day: 24 }, { day: 25 },
  { day: 26 }, { day: 27 }, { day: 28, event: true, label: 'Google One', color: 'bg-tertiary' }, { day: 29 }, { day: 30 },
  { day: 31 }
];

const upNext = [
  { name: 'Internet Bill', date: 'Today • Link3', amount: '৳3,500', color: 'text-primary' },
  { name: 'Car Loan', date: 'Oct 15 • Bank Asia', amount: '৳12,400', color: 'text-secondary' },
  { name: 'Google One', date: 'Oct 28 • Subscription', amount: '৳200', color: 'text-tertiary' },
];

export default function Calendar() {
  const [selectedDay, setSelectedDay] = useState(null);
  return (
    <div className="flex h-[calc(100vh-4rem)]">
      <section className="flex-1 p-10 overflow-y-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-headline font-bold text-on-surface">October 2024</h1>
            <p className="text-sm text-on-surface-variant mt-1 flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">schedule</span>
              Viewing scheduled financial obligations for this period.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center hover:bg-surface-bright transition-colors">
              <span className="material-symbols-outlined text-sm">chevron_left</span>
            </button>
            <button className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center hover:bg-surface-bright transition-colors">
              <span className="material-symbols-outlined text-sm">chevron_right</span>
            </button>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="glass-card p-6 rounded-[2rem]">
          <div className="grid grid-cols-7 gap-1 mb-2">
            {days.map(d => (
              <div key={d} className="text-center text-[10px] font-label uppercase tracking-widest text-on-surface-variant py-2">{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {calendarDays.map(({ day, event, label, color }) => (
              <div
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`relative p-2 rounded-xl cursor-pointer transition-all min-h-[60px] flex flex-col items-start
                  ${selectedDay === day ? 'bg-primary/20 ring-1 ring-primary' : 'hover:bg-surface-container-high/50'}`}
              >
                <span className={`text-sm font-label ${event ? 'font-bold text-on-surface' : 'text-on-surface-variant'}`}>{day}</span>
                {event && (
                  <div className={`mt-1 text-[8px] font-label font-bold text-on-primary px-1.5 py-0.5 rounded-full ${color} truncate w-full`}>{label}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Right Sidebar */}
      <aside className="w-72 bg-surface-container-low p-8 border-l border-outline-variant/10 overflow-y-auto">
        {/* Financial Pulse */}
        <div className="glass-card p-5 rounded-2xl mb-6 text-center">
          <p className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant mb-2">Financial Pulse</p>
          <p className="text-xs font-label text-on-surface-variant mb-3">Total Obligation</p>
          <p className="text-3xl font-headline font-bold text-on-surface mb-4">৳82,109</p>
          <div className="flex justify-around">
            <div>
              <p className="text-[10px] font-label text-secondary font-bold uppercase">Paid</p>
              <p className="text-lg font-headline font-bold text-secondary">৳53,400</p>
            </div>
            <div className="border-l border-outline-variant/20"></div>
            <div>
              <p className="text-[10px] font-label text-primary font-bold uppercase">Pending</p>
              <p className="text-lg font-headline font-bold text-primary">৳28,709</p>
            </div>
          </div>
        </div>

        {/* Up Next */}
        <h3 className="font-headline font-bold text-on-surface mb-5">Up Next</h3>
        <div className="space-y-4 mb-8">
          {upNext.map(u => (
            <div key={u.name} className="glass-card p-4 rounded-2xl flex items-center justify-between">
              <div>
                <p className="text-sm font-bold font-headline text-on-surface">{u.name}</p>
                <p className="text-[10px] font-label text-on-surface-variant">{u.date}</p>
              </div>
              <p className={`text-sm font-bold ${u.color}`}>{u.amount}</p>
            </div>
          ))}
        </div>

        <div className="glass-card p-5 rounded-2xl">
          <div className="flex items-center gap-2 mb-3">
            <span className="material-symbols-outlined text-tertiary text-sm">smart_toy</span>
            <h4 className="font-headline font-bold text-on-surface text-sm">Automate Obligations</h4>
          </div>
          <p className="text-xs text-on-surface-variant font-label leading-relaxed">Let Kori handle your recurring bills automatically with Titanium Smart-Vault.</p>
        </div>
      </aside>
    </div>
  );
}
