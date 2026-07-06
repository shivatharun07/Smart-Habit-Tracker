import React from 'react';

function StreakBadge({ streak, label }) {
  return (
    <div className="flex items-center gap-2 bg-[#0B1220] border border-[#1E293B] px-3 py-2 rounded-xl">
      <span className="text-2xl">🔥</span>
      <div>
        <p className="text-xs text-[#94A3B8]">{label}</p>
        <p className="font-semibold text-[#FACC15]">{streak} days</p>
      </div>
    </div>
  );
}

export default StreakBadge;
