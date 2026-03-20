import React from 'react';
import Sidebar from './Sidebar';
import TopBar from './TopBar';

export default function Layout({ children }) {
  return (
    <div className="bg-background text-on-surface min-h-screen">
      <Sidebar />
      <TopBar />
      <main className="ml-64 pt-16 min-h-screen overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
