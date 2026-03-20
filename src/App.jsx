import React, { useState, useEffect } from 'react';
import './index.css';

function App() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      document.documentElement.classList.remove('dark');
      setTheme('light');
    } else {
      document.documentElement.classList.add('dark');
      setTheme('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (theme === 'dark') {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setTheme('light');
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setTheme('dark');
    }
  };

  return (
    <div className="bg-surface text-on-surface font-body selection:bg-primary selection:text-on-primary">
      {/* TopAppBar */}
      <header className="bg-[#131313] dark:bg-[#131313] docked full-width top-0 sticky z-50">
        <div className="flex justify-between items-center w-full px-6 h-16">
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-[#ffb5a0] dark:text-[#ffb5a0] hover:bg-[#353534] transition-colors duration-300 p-2 rounded-full cursor-pointer active:scale-95 transition-transform" data-icon="menu">menu</span>
            <h1 className="font-['Space_Grotesk'] font-bold tracking-tight text-2xl font-black tracking-tighter text-[#ffb5a0] dark:text-[#ffb5a0]">Kori</h1>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={toggleTheme}
              className="w-10 h-10 rounded-full flex items-center justify-center bg-surface-container-highest/30 border border-outline-variant/20 hover:bg-surface-container-highest transition-all duration-300 active:scale-90 group relative overflow-hidden" 
              id="theme-toggle"
            >
              <span className="material-symbols-outlined text-xl text-primary block dark:hidden" data-icon="light_mode">light_mode</span>
              <span className="material-symbols-outlined text-xl text-secondary hidden dark:block" data-icon="dark_mode">dark_mode</span>
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>
            <div className="w-10 h-10 rounded-full border border-outline-variant/30 overflow-hidden hover:bg-[#353534] transition-colors duration-300 cursor-pointer active:scale-95 transition-transform">
              <img alt="User profile" className="w-full h-full object-cover" data-alt="User avatar placeholder with dark aesthetic" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCwU_Z2LuiXB88Tow3oS_dXaO2lJ8ul9XMmnVCT32Es8yO6yxPPw64KCxqevrPYROjsG3Bq7Z8o0afX87ZoaAx_8MODckRjBHNKPvWl5rcXam0g9eGc-dFO_mlQ2hDspPO0MhzSojZhzEA5_Ic9h7Tid4aSAb-Dmso8H2RuF6vPSqqjdvED_H2rr-y0lKkr7Gm9KxELfjOaqtfMtXK5ON_6woahyxpkuC5OBke5J6pFaYY8YDDaiIorP5-Y1V_VLPJ19uLZWQt6tNP"/>
            </div>
          </div>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto px-6 pt-8 pb-32">
        {/* Hero: Balance & Insights Asymmetric Bento */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-12">
          {/* Main Balance Card (High Glow) */}
          <div className="md:col-span-8 relative overflow-hidden rounded-[2.5rem] bg-surface-container-low p-8 flex flex-col justify-between min-h-[320px] group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] rounded-full -mr-20 -mt-20"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-secondary/5 blur-[80px] rounded-full -ml-10 -mb-10"></div>
            <div className="z-10">
              <p className="font-label text-on-surface-variant uppercase tracking-[0.2em] text-xs mb-2">Available Balance</p>
              <h2 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter text-on-surface">৳ 142,550.<span className="text-on-surface-variant opacity-50">00</span></h2>
            </div>
            <div className="z-10 flex flex-wrap gap-4 items-end justify-between">
              <div className="flex gap-8">
                <div>
                  <p className="font-label text-on-surface-variant text-[10px] uppercase tracking-widest mb-1">Monthly Income</p>
                  <p className="text-secondary font-headline text-xl font-medium tracking-tight">+ ৳ 85,000</p>
                </div>
                <div>
                  <p className="font-label text-on-surface-variant text-[10px] uppercase tracking-widest mb-1">Monthly Expenses</p>
                  <p className="text-primary font-headline text-xl font-medium tracking-tight">- ৳ 42,120</p>
                </div>
              </div>
              <button className="molten-gradient text-on-primary px-8 py-4 rounded-full font-headline font-bold text-sm tracking-wide shadow-[0_10px_30px_-10px_rgba(255,86,37,0.4)] hover:scale-105 active:scale-95 transition-all">
                Transfer Funds
              </button>
            </div>
          </div>
          {/* Budget Pulse (Vertical Bento) */}
          <div className="md:col-span-4 rounded-[2.5rem] bg-surface-container-high p-8 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-8">
                <span className="material-symbols-outlined text-secondary text-4xl" data-icon="rocket_launch">rocket_launch</span>
                <div className="bg-surface-container-highest px-3 py-1 rounded-full border border-outline-variant/10">
                  <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-tighter">Budget Goal</span>
                </div>
              </div>
              <h3 className="font-headline text-2xl font-bold leading-tight mb-4">You've saved 75% of your target.</h3>
            </div>
            <div className="relative pt-12">
              <div className="h-2 w-full bg-surface-container-lowest rounded-full overflow-hidden">
                <div className="h-full molten-gradient w-3/4 shadow-[0_0_15px_rgba(255,181,160,0.3)]"></div>
              </div>
              <div className="flex justify-between mt-4">
                <p className="text-[10px] font-label text-on-surface-variant uppercase tracking-widest">৳ 75k saved</p>
                <p className="text-[10px] font-label text-secondary uppercase tracking-widest">Target ৳ 100k</p>
              </div>
            </div>
          </div>
        </div>

        {/* Secondary Section: Recent Activity & Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Activity Feed */}
          <div className="lg:col-span-2">
            <div className="flex justify-between items-center mb-6 px-2">
              <h3 className="font-headline text-xl font-bold tracking-tight">Recent Activity</h3>
              <button className="text-primary text-xs font-label uppercase tracking-widest hover:underline">View All</button>
            </div>
            <div className="space-y-4">
              {/* Item 1 */}
              <div className="group flex items-center justify-between p-5 rounded-3xl bg-surface-container transition-all hover:bg-surface-container-high cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-surface-container-highest flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined" data-icon="shopping_bag">shopping_bag</span>
                  </div>
                  <div>
                    <p className="font-headline font-semibold text-on-surface">Uniqlo Bangladesh</p>
                    <p className="text-xs text-on-surface-variant/60 font-label">Today • 2:45 PM</p>
                  </div>
                </div>
                <p className="font-headline font-bold text-on-surface">- ৳ 4,500</p>
              </div>
              {/* Item 2 */}
              <div className="group flex items-center justify-between p-5 rounded-3xl bg-surface-container transition-all hover:bg-surface-container-high cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-surface-container-highest flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined" data-icon="restaurant">restaurant</span>
                  </div>
                  <div>
                    <p className="font-headline font-semibold text-on-surface">Cloud 7 Restaurant</p>
                    <p className="text-xs text-on-surface-variant/60 font-label">Yesterday • 8:20 PM</p>
                  </div>
                </div>
                <p className="font-headline font-bold text-on-surface">- ৳ 2,150</p>
              </div>
              {/* Item 3 */}
              <div className="group flex items-center justify-between p-5 rounded-3xl bg-surface-container transition-all hover:bg-surface-container-high cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-surface-container-highest flex items-center justify-center text-on-tertiary-fixed group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined" data-icon="payments">payments</span>
                  </div>
                  <div>
                    <p className="font-headline font-semibold text-on-surface">Salary Credit</p>
                    <p className="text-xs text-on-surface-variant/60 font-label">Oct 28 • 9:00 AM</p>
                  </div>
                </div>
                <p className="font-headline font-bold text-secondary">+ ৳ 85,000</p>
              </div>
            </div>
          </div>
          {/* Expense Breakdown Orbs */}
          <div className="lg:col-span-1">
            <h3 className="font-headline text-xl font-bold tracking-tight mb-6 px-2">Spending Trends</h3>
            <div className="bg-surface-container-lowest rounded-[2.5rem] p-8 border border-outline-variant/5">
              <div className="space-y-8">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <svg className="w-16 h-16 transform -rotate-90">
                      <circle className="text-surface-container-highest" cx="32" cy="32" fill="transparent" r="28" stroke="currentColor" strokeWidth="6"></circle>
                      <circle className="text-primary" cx="32" cy="32" fill="transparent" r="28" stroke="currentColor" strokeDasharray="175" strokeDashoffset="40" strokeWidth="6"></circle>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="material-symbols-outlined text-sm text-primary" data-icon="home">home</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <span className="text-xs font-bold text-on-surface">Rent &amp; Utilities</span>
                      <span className="text-xs text-on-surface-variant">৳ 25,000</span>
                    </div>
                    <p className="text-[10px] text-on-surface-variant/50 uppercase tracking-widest">72% of category budget</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <svg className="w-16 h-16 transform -rotate-90">
                      <circle className="text-surface-container-highest" cx="32" cy="32" fill="transparent" r="28" stroke="currentColor" strokeWidth="6"></circle>
                      <circle className="text-secondary" cx="32" cy="32" fill="transparent" r="28" stroke="currentColor" strokeDasharray="175" strokeDashoffset="120" strokeWidth="6"></circle>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="material-symbols-outlined text-sm text-secondary" data-icon="directions_car">directions_car</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <span className="text-xs font-bold text-on-surface">Transportation</span>
                      <span className="text-xs text-on-surface-variant">৳ 8,200</span>
                    </div>
                    <p className="text-[10px] text-on-surface-variant/50 uppercase tracking-widest">31% of category budget</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <svg className="w-16 h-16 transform -rotate-90">
                      <circle className="text-surface-container-highest" cx="32" cy="32" fill="transparent" r="28" stroke="currentColor" strokeWidth="6"></circle>
                      <circle className="text-tertiary" cx="32" cy="32" fill="transparent" r="28" stroke="currentColor" strokeDasharray="175" strokeDashoffset="150" strokeWidth="6"></circle>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="material-symbols-outlined text-sm text-tertiary" data-icon="local_mall">local_mall</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <span className="text-xs font-bold text-on-surface">Lifestyle</span>
                      <span className="text-xs text-on-surface-variant">৳ 4,920</span>
                    </div>
                    <p className="text-[10px] text-on-surface-variant/50 uppercase tracking-widest">14% of category budget</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* BottomNavBar (Mobile) */}
      <nav className="fixed bottom-0 left-0 w-full flex justify-around items-end pb-6 px-4 md:hidden z-50 bg-[#131313]/80 backdrop-blur-xl dark:bg-[#131313]/80 border-t border-[#5b4139]/15 shadow-[0_-10px_40px_-5px_rgba(255,181,160,0.08)]">
        <div className="flex flex-col items-center justify-center bg-gradient-to-br from-[#ffb5a0] to-[#ff5625] text-white rounded-2xl p-3 transform -translate-y-2 scale-110 shadow-lg cursor-pointer">
          <span className="material-symbols-outlined text-2xl" data-icon="account_balance_wallet" style={{ fontVariationSettings: "'FILL' 1" }}>account_balance_wallet</span>
          <span className="font-['Manrope'] text-[8px] font-bold uppercase mt-1">Wallet</span>
        </div>
        <div className="flex flex-col items-center justify-center text-[#e4beb4] p-2 opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
          <span className="material-symbols-outlined text-2xl" data-icon="query_stats">query_stats</span>
          <span className="font-['Manrope'] text-[8px] font-bold uppercase mt-1">Insights</span>
        </div>
        <div className="flex flex-col items-center justify-center text-[#e4beb4] p-2 opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
          <span className="material-symbols-outlined text-2xl" data-icon="add_circle">add_circle</span>
          <span className="font-['Manrope'] text-[8px] font-bold uppercase mt-1">Add</span>
        </div>
        <div className="flex flex-col items-center justify-center text-[#e4beb4] p-2 opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
          <span className="material-symbols-outlined text-2xl" data-icon="person">person</span>
          <span className="font-['Manrope'] text-[8px] font-bold uppercase mt-1">Profile</span>
        </div>
      </nav>

      {/* Desktop Floating Orb FAB */}
      <div className="hidden md:flex fixed bottom-8 right-8 z-50">
        <button className="w-16 h-16 rounded-full molten-gradient flex items-center justify-center text-on-primary shadow-[0_15px_45px_rgba(255,86,37,0.5)] hover:scale-110 transition-transform active:scale-95 cursor-pointer">
          <span className="material-symbols-outlined text-3xl" data-icon="add">add</span>
        </button>
      </div>
    </div>
  );
}

export default App;
