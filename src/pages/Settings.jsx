import React, { useState } from 'react';

const settingGroups = [
  {
    icon: 'tune', title: 'Account Preferences', items: [
      { label: 'Primary Currency', sub: 'Default for all balance tracking', value: 'BDT ৳', type: 'select' },
      { label: 'Language', sub: 'Regional formatting & text', value: 'Bengali (BD)', type: 'select' },
      { label: 'Two-factor Authentication', sub: 'Secure your account with 2FA', value: true, type: 'toggle' },
    ]
  },
  {
    icon: 'shield', title: 'Privacy & Security', items: [
      { label: 'Biometric Login', sub: 'Use fingerprint or face ID', value: true, type: 'toggle' },
      { label: 'Transaction PIN', sub: 'Require PIN for transfers', value: false, type: 'toggle' },
      { label: 'Data Export', sub: 'Download all your data', value: null, type: 'button', btnLabel: 'Export' },
    ]
  },
  {
    icon: 'palette', title: 'Appearance', items: [
      { label: 'Color Theme', sub: 'Titanium Ember (current)', value: 'Titanium Ember', type: 'select' },
      { label: 'Dynamic Interface', sub: 'UI adapts to spending behavior and time of day', value: true, type: 'toggle' },
    ]
  },
];

function Toggle({ value }) {
  const [checked, setChecked] = useState(value);
  return (
    <button onClick={() => setChecked(!checked)} className={`w-12 h-6 rounded-full transition-colors relative ${checked ? 'bg-secondary' : 'bg-surface-container-high'}`}>
      <div className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-transform ${checked ? 'translate-x-6' : 'translate-x-0.5'}`}></div>
    </button>
  );
}

export default function Settings() {
  return (
    <div className="flex h-[calc(100vh-4rem)]">
      <section className="flex-1 p-10 overflow-y-auto">
        {/* Profile Hero */}
        <div className="glass-card p-8 rounded-[2rem] mb-8 flex items-center gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-secondary/5 rounded-full -mr-24 -mt-24 blur-2xl"></div>
          <div className="relative">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKG_uP7SkpRdZKJ3EXKrZ_kZrmBYneJ7Jar6TQPb-IAPUb3LB5U3em7oggZp1E07diL1ShIsl5lyYk8t4pj2P_KFLXN7nKBKc4xT8w_M-b0QFGinSV2QKzKod3lP5wzJ8oa0u7l3qbBAgMdO4c6ny75L6uZS30T3VdtW-8zusF9D7XD06uk_A0E5aUzHfBT9nmzLaQa8VOP-nv7K-Iq60j85Gk7eNBEvfjMnDjx5jLm62GWLXgV3LgxEbKWdimNldgA3wXE8_KvRmv"
              alt="Profile" className="w-20 h-20 rounded-full border-2 border-secondary/30 object-cover" />
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-secondary rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-on-secondary text-xs">check</span>
            </div>
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-headline font-bold text-on-surface">Zubair Ahmed</h1>
            <p className="text-sm text-on-surface-variant font-label">zubair.ahmed@example.com</p>
            <div className="flex items-center gap-2 mt-3">
              <span className="bg-secondary/20 text-secondary text-[10px] font-label font-bold uppercase tracking-widest px-3 py-1 rounded-full">Premium Status</span>
              <span className="text-xs text-on-surface-variant font-label">Pro features enabled since Jan 2024</span>
            </div>
          </div>
          <button className="text-primary font-label text-xs font-bold hover:underline">View Benefits</button>
        </div>

        {/* Settings Groups */}
        <div className="space-y-6">
          {settingGroups.map(group => (
            <div key={group.title} className="glass-card p-6 rounded-2xl">
              <div className="flex items-center gap-2 mb-5 pb-4 border-b border-outline-variant/10">
                <span className="material-symbols-outlined text-secondary text-sm">{group.icon}</span>
                <h3 className="font-headline font-bold text-on-surface">{group.title}</h3>
              </div>
              <div className="space-y-5">
                {group.items.map(item => (
                  <div key={item.label} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-label text-on-surface font-bold">{item.label}</p>
                      <p className="text-xs text-on-surface-variant font-label">{item.sub}</p>
                    </div>
                    {item.type === 'toggle' && <Toggle value={item.value} />}
                    {item.type === 'select' && (
                      <div className="flex items-center gap-2 bg-surface-container px-3 py-2 rounded-xl cursor-pointer hover:bg-surface-container-high transition-colors">
                        <span className="text-xs font-label text-on-surface">{item.value}</span>
                        <span className="material-symbols-outlined text-on-surface-variant text-sm">expand_more</span>
                      </div>
                    )}
                    {item.type === 'button' && (
                      <button className="px-4 py-1.5 bg-surface-container-high rounded-full text-xs font-label font-bold text-on-surface hover:bg-surface-bright transition-colors">
                        {item.btnLabel}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="text-center py-4">
            <p className="text-[10px] font-label text-on-surface-variant/40 uppercase tracking-widest">Kori Desktop • Version 2.4.1-Titanium</p>
          </div>
        </div>
      </section>
    </div>
  );
}
