import React from 'react'

const NavItem = ({ icon, label, active = false }) => {
  return (
    <a 
      href="#" 
      className={`flex items-center gap-3 p-3 rounded-xl transition-all 
        ${active ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
    >
      {icon} 
      <span className="font-medium">{label}</span>
    </a>
  );
}

export default NavItem