import React from 'react';
import { LayoutDashboard, BarChart3, Settings, X, Command } from 'lucide-react';
import NavItem from './NavItem'; // Chota component import kiya

const Sidebar = ({ isOpen, setIsOpen }) => {
  return (
    <aside className={`
      fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white p-6 transition-transform duration-300 ease-in-out
      ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
      md:relative md:translate-x-0 md:flex md:flex-col
    `}>
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-500/20">
            <Command size={24} className="text-white" />
          </div>
          <span className="tracking-tight">DevDash</span>
        </h1>
        <button className="md:hidden" onClick={() => setIsOpen(false)}>
          <X size={24} />
        </button>
      </div>

      <nav className="flex-1 space-y-2">
        <NavItem icon={<LayoutDashboard size={20} />} label="Dashboard" active />
        <NavItem icon={<BarChart3 size={20} />} label="Analytics" />
        <NavItem icon={<Settings size={20} />} label="Settings" />
      </nav>
    </aside>
  );
};

export default Sidebar;