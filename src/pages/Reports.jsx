import React from 'react';

const exportTypes = [
  { icon: 'description', title: 'Bank Statement', desc: 'Comprehensive record of all inbound and outbound transactions across connected accounts.' },
  { icon: 'receipt_long', title: 'Tax Summary', desc: 'Categorized expenses and income for direct NBR filing in Bangladesh. Compliant for 2024.' },
  { icon: 'waterfall_chart', title: 'Cash Flow', desc: 'Visualize liquidity and burn rate across different operational departments and projects.' },
  { icon: 'manage_search', title: 'Audit Logs', desc: 'Technical logs showing all manual adjustments and security-sensitive financial changes.' },
];

const recentFiles = [
  { name: 'Q2_Financial_Audit_Final.pdf', date: 'Generated on 12 Jul 2024 • 4.2 MB', tag: 'System-wide', tagLabel: 'Scope', icon: 'picture_as_pdf', color: 'text-primary' },
  { name: 'Merchant_Payouts_June.csv', date: 'Generated on 02 Jul 2024 • 1.8 MB', tag: 'Merchant #882', tagLabel: 'Account', icon: 'table_chart', color: 'text-secondary' },
  { name: 'Annual_Tax_Report_2023.pdf', date: 'Generated on 28 Jun 2024 • 12.5 MB', tag: 'Corporate Filing', tagLabel: 'Type', icon: 'picture_as_pdf', color: 'text-primary' },
];

export default function Reports() {
  return (
    <div className="flex h-[calc(100vh-4rem)]">
      <section className="flex-1 p-10 overflow-y-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-headline font-bold text-on-surface">Reports & Exports</h1>
          <p className="text-sm text-on-surface-variant mt-1">Compile and export your financial data in multiple formats.</p>
        </div>

        {/* Annual Performance Banner */}
        <div className="glass-card p-8 rounded-[2rem] mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/5 rounded-full -mr-32 -mt-32 blur-2xl"></div>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant mb-2">Annual Performance Summary</p>
              <h2 className="text-4xl font-headline font-bold text-on-surface mb-2">Current Quarter Q3</h2>
              <p className="text-sm text-on-surface-variant">Target Achievement — Primary Expense: Logistics & Cloud</p>
            </div>
            <div className="text-right">
              <p className="text-4xl font-headline font-bold text-secondary">৳4,12,000</p>
              <p className="text-xs text-on-surface-variant font-label mt-1">Total processed this quarter</p>
            </div>
          </div>
        </div>

        {/* Generate Exports */}
        <h3 className="font-headline font-bold text-on-surface mb-2">Generate Exports</h3>
        <p className="text-xs text-on-surface-variant mb-6 font-label">Select your parameters to compile financial data</p>
        <div className="grid grid-cols-2 gap-4 mb-10">
          {exportTypes.map(e => (
            <div key={e.title} className="glass-card p-6 rounded-2xl hover:bg-surface-container-high/30 transition-all cursor-pointer group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-surface-container-high flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-primary">{e.icon}</span>
                </div>
                <div>
                  <h4 className="font-headline font-bold text-on-surface mb-1">{e.title}</h4>
                  <p className="text-xs text-on-surface-variant font-label leading-relaxed">{e.desc}</p>
                </div>
              </div>
              <button className="mt-4 w-full py-2 bg-surface-container-high rounded-lg text-xs font-label text-on-surface font-bold hover:bg-surface-bright transition-colors">
                Generate
              </button>
            </div>
          ))}
        </div>

        {/* Recently Generated */}
        <h3 className="font-headline font-bold text-on-surface mb-5">Recently Generated</h3>
        <div className="space-y-3">
          {recentFiles.map(f => (
            <div key={f.name} className="glass-card p-5 rounded-2xl flex items-center justify-between hover:bg-surface-container-high/20 transition-all cursor-pointer group">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-surface-container-high flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className={`material-symbols-outlined ${f.color}`}>{f.icon}</span>
                </div>
                <div>
                  <p className="font-headline font-bold text-on-surface text-sm">{f.name}</p>
                  <p className="text-xs text-on-surface-variant/60 font-label">{f.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant">{f.tagLabel}</p>
                  <p className="text-xs font-bold text-on-surface">{f.tag}</p>
                </div>
                <button className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center hover:bg-primary/20 transition-colors">
                  <span className="material-symbols-outlined text-primary text-sm">download</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
