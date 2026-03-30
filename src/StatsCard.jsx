import React from 'react'

const StatsCard = ({ label, value, trend, color }) => {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300">
            <p className="text-slate-500 text-sm font-medium">{label}</p>
            <div className="flex justify-between items-end mt-2">
                <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
                <span className={`${color} text-sm font-semibold`}>{trend}</span>
            </div>
        </div>
    )
}

export default StatsCard