import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const steps = [
  { id: 1, label: 'Your Identity', icon: 'person' },
  { id: 2, label: 'First Wallet', icon: 'account_balance_wallet' },
  { id: 3, label: 'Monthly Income', icon: 'payments' },
];

const currencies = ['BDT ৳', 'USD $', 'EUR €', 'GBP £', 'INR ₹'];
const walletTypes = [
  { id: 'cash', icon: 'payments', label: 'Cash Wallet', sub: 'Physical cash on hand' },
  { id: 'bank', icon: 'account_balance', label: 'Bank Account', sub: 'Savings or current account' },
  { id: 'mobile', icon: 'smartphone', label: 'Mobile Banking', sub: 'bKash, Nagad, Rocket' },
];

export default function Onboarding() {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({
    fullName: user?.user_metadata?.full_name || '',
    currency: 'BDT ৳',
    walletType: 'bank',
    walletName: '',
    income: '',
  });

  const next = () => setStep(s => Math.min(s + 1, 3));
  const back = () => setStep(s => Math.max(s - 1, 1));

  const finish = async () => {
    setLoading(true);
    await updateProfile({
      full_name: data.fullName,
      currency: data.currency.split(' ')[0],
      onboarding_done: true,
    });
    setLoading(false);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      {/* Ambient glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-secondary/5 rounded-full blur-[120px]"></div>
      </div>

      <div className="w-full max-w-lg relative z-10">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-headline font-bold tracking-tighter text-primary mb-1">Kori</h1>
          <p className="text-sm font-label text-on-surface-variant">Let's personalize your experience</p>
        </div>

        {/* Step progress */}
        <div className="flex items-center justify-center gap-0 mb-10">
          {steps.map((s, i) => (
            <React.Fragment key={s.id}>
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300
                  ${step > s.id ? 'bg-secondary text-on-secondary' :
                    step === s.id ? 'bg-primary text-on-primary shadow-lg shadow-primary/30' :
                    'bg-surface-container-high text-on-surface-variant'}`}
                >
                  {step > s.id
                    ? <span className="material-symbols-outlined text-sm">check</span>
                    : <span className="material-symbols-outlined text-sm">{s.icon}</span>
                  }
                </div>
                <span className={`text-[9px] font-label mt-1.5 uppercase tracking-wider ${step === s.id ? 'text-primary font-bold' : 'text-on-surface-variant/40'}`}>{s.label}</span>
              </div>
              {i < steps.length - 1 && (
                <div className={`flex-1 max-w-[80px] h-px mx-2 transition-colors ${step > s.id ? 'bg-secondary' : 'bg-outline-variant/20'}`}></div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Step Card */}
        <div className="glass-card p-8 rounded-[2rem]" style={{ border: '1px solid rgba(91,65,57,0.2)' }}>

          {/* Step 1 — Identity */}
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-headline font-bold text-on-surface mb-1">What should we call you?</h2>
              <p className="text-sm text-on-surface-variant font-label mb-8">Your personal details help us personalize your Kori workspace.</p>

              <div className="space-y-5">
                <div>
                  <label className="block text-[10px] font-label uppercase tracking-widest text-on-surface-variant mb-2">Full Name</label>
                  <input
                    type="text"
                    value={data.fullName}
                    onChange={(e) => setData({ ...data, fullName: e.target.value })}
                    placeholder="Your full name"
                    className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded-xl px-4 py-3 text-sm font-label text-on-surface placeholder:text-on-surface-variant/30 focus:outline-none focus:ring-1 focus:ring-primary/40 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-label uppercase tracking-widest text-on-surface-variant mb-2">Primary Currency</label>
                  <div className="flex flex-wrap gap-2">
                    {currencies.map(c => (
                      <button
                        key={c}
                        onClick={() => setData({ ...data, currency: c })}
                        className={`px-4 py-2 rounded-full text-sm font-label font-bold transition-all
                          ${data.currency === c ? 'bg-primary text-on-primary' : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-bright'}`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2 — Wallet */}
          {step === 2 && (
            <div>
              <h2 className="text-2xl font-headline font-bold text-on-surface mb-1">Add your first wallet</h2>
              <p className="text-sm text-on-surface-variant font-label mb-8">Start tracking from any source — cash, bank, or mobile banking.</p>
              <div className="space-y-3 mb-6">
                {walletTypes.map(w => (
                  <div
                    key={w.id}
                    onClick={() => setData({ ...data, walletType: w.id })}
                    className={`flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all border
                      ${data.walletType === w.id ? 'border-primary/50 bg-primary/5' : 'border-outline-variant/10 bg-surface-container hover:bg-surface-container-high'}`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${data.walletType === w.id ? 'bg-primary/20' : 'bg-surface-container-high'}`}>
                      <span className={`material-symbols-outlined text-sm ${data.walletType === w.id ? 'text-primary' : 'text-on-surface-variant'}`}>{w.icon}</span>
                    </div>
                    <div>
                      <p className="text-sm font-headline font-bold text-on-surface">{w.label}</p>
                      <p className="text-xs text-on-surface-variant font-label">{w.sub}</p>
                    </div>
                    {data.walletType === w.id && <span className="material-symbols-outlined text-primary ml-auto text-sm">check_circle</span>}
                  </div>
                ))}
              </div>
              <div>
                <label className="block text-[10px] font-label uppercase tracking-widest text-on-surface-variant mb-2">Wallet Name (optional)</label>
                <input
                  type="text"
                  value={data.walletName}
                  onChange={(e) => setData({ ...data, walletName: e.target.value })}
                  placeholder="e.g. Main Savings, bKash, Cash"
                  className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded-xl px-4 py-3 text-sm font-label text-on-surface placeholder:text-on-surface-variant/30 focus:outline-none focus:ring-1 focus:ring-primary/40 transition-all"
                />
              </div>
            </div>
          )}

          {/* Step 3 — Income */}
          {step === 3 && (
            <div>
              <h2 className="text-2xl font-headline font-bold text-on-surface mb-1">Set your monthly income</h2>
              <p className="text-sm text-on-surface-variant font-label mb-8">This helps Kori calculate budgets, savings goals, and spending analysis.</p>
              <div>
                <label className="block text-[10px] font-label uppercase tracking-widest text-on-surface-variant mb-2">Monthly Income ({data.currency})</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant font-headline font-bold">{data.currency.split(' ')[1] || '৳'}</span>
                  <input
                    type="number"
                    value={data.income}
                    onChange={(e) => setData({ ...data, income: e.target.value })}
                    placeholder="0"
                    className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded-xl px-4 py-4 pl-10 text-2xl font-headline font-bold text-on-surface placeholder:text-on-surface-variant/30 focus:outline-none focus:ring-1 focus:ring-secondary/40 transition-all"
                  />
                </div>
                <p className="text-xs text-on-surface-variant/50 font-label mt-3">You can change this anytime in Settings.</p>
              </div>

              <div className="mt-8 p-4 rounded-2xl bg-secondary/5 border border-secondary/10">
                <div className="flex items-center gap-2 mb-2">
                  <span className="material-symbols-outlined text-secondary text-sm">celebration</span>
                  <p className="text-sm font-headline font-bold text-on-surface">You're all set, {data.fullName || 'there'}!</p>
                </div>
                <p className="text-xs text-on-surface-variant font-label">Your Kori Titanium workspace is ready. Let's start tracking.</p>
              </div>
            </div>
          )}

          {/* Nav buttons */}
          <div className="flex gap-3 mt-8">
            {step > 1 && (
              <button
                onClick={back}
                className="flex-1 py-3 bg-surface-container-high rounded-xl font-label text-sm text-on-surface font-bold hover:bg-surface-bright transition-colors"
              >
                Back
              </button>
            )}
            {step < 3 ? (
              <button
                onClick={next}
                disabled={step === 1 && !data.fullName}
                className="flex-1 molten-gradient text-on-primary font-headline font-bold py-3 rounded-xl transition-all active:scale-95 disabled:opacity-40"
              >
                Continue
              </button>
            ) : (
              <button
                onClick={finish}
                disabled={loading}
                className="flex-1 molten-gradient text-on-primary font-headline font-bold py-3 rounded-xl transition-all active:scale-95 disabled:opacity-60"
              >
                {loading ? 'Setting up...' : '✦ Launch Kori'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
