import React, { useState } from 'react'
import { Command,LayoutDashboard, BarChart3, Settings, Menu, X, User } from 'lucide-react';
import Sidebar from './Sidebar';
import StatsCard from './StatsCard';


const App = () => {
  // Mobile menu ke liye state
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const stats = [
    { label: 'Total Users', value: '12,482', trend: '+12%', color: 'text-green-500' },
    { label: 'Revenue', value: '$45,210', trend: '+8.4%', color: 'text-green-500' },
    { label: 'Active Sessions', value: '1,105', trend: '-2.1%', color: 'text-red-500' },
    { label: 'Conversion', value: '4.2%', trend: '+0.5%', color: 'text-green-500' },
  ];
  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6">
          <button
            className="md:hidden p-2 hover:bg-slate-100 rounded-lg"
            onClick={() => setIsSidebarOpen(true)}
          >
            <Menu size={24} />
          </button>
          <h2 className="text-lg font-semibold text-slate-800">Dashboard Overview</h2>
          <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">JD</div>
        </header>

        <section className="p-6 md:p-8 overflow-y-auto">
          {/* Responsive Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((data, index) => (
              <StatsCard key={index} {...data} />
            ))}
          </div>

          {/* Main Content Placeholder */}
          <div className="h-96 bg-white/70 backdrop-blur-md border-2 border-dashed border-slate-200 rounded-3xl flex items-center justify-center text-slate-400">
            Chart or Data Table Space
          </div>
        </section>
      </main>
    </div>
  )
}

export default App