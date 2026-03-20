import React from 'react';

export default function TopBar({ title }) {
  return (
    <header className="fixed top-0 right-0 w-[calc(100%-16rem)] h-16 z-40 bg-[#131313]/60 backdrop-blur-xl flex justify-between items-center px-10 border-b border-outline-variant/10">
      <div className="relative w-80">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface-variant text-xl">search</span>
        <input
          className="w-full bg-surface-container-lowest border border-outline-variant/10 rounded-full py-2 pl-11 pr-4 text-sm font-label focus:outline-none focus:ring-1 focus:ring-primary/30 transition-all placeholder:text-on-surface-variant/40 text-on-surface"
          placeholder="Search transactions, tags..."
          type="text"
        />
      </div>
      <div className="flex items-center gap-4">
        <button className="text-on-surface-variant hover:bg-surface-container rounded-full p-2 transition-all">
          <span className="material-symbols-outlined">notifications</span>
        </button>
        <button className="text-on-surface-variant hover:bg-surface-container rounded-full p-2 transition-all">
          <span className="material-symbols-outlined">help_outline</span>
        </button>
        <div className="flex items-center gap-3 border-l border-outline-variant/20 pl-4">
          <div className="text-right">
            <p className="text-xs font-bold font-headline text-on-surface">Zubair Ahmed</p>
            <p className="text-[10px] text-primary font-label">Premium Member</p>
          </div>
          <img
            alt="User Profile"
            className="w-9 h-9 rounded-full border-2 border-primary/20 object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKG_uP7SkpRdZKJ3EXKrZ_kZrmBYneJ7Jar6TQPb-IAPUb3LB5U3em7oggZp1E07diL1ShIsl5lyYk8t4pj2P_KFLXN7nKBKc4xT8w_M-b0QFGinSV2QKzKod3lP5wzJ8oa0u7l3qbBAgMdO4c6ny75L6uZS30T3VdtW-8zusF9D7XD06uk_A0E5aUzHfBT9nmzLaQa8VOP-nv7K-Iq60j85Gk7eNBEvfjMnDjx5jLm62GWLXgV3LgxEbKWdimNldgA3wXE8_KvRmv"
          />
        </div>
      </div>
    </header>
  );
}
