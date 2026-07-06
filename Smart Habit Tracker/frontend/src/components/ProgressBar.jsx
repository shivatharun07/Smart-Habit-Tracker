import React from 'react';
import { motion } from 'framer-motion';

function ProgressBar({ percentage }) {
  return (
    <div className="w-full">
      <div className="flex justify-between mb-2.5">
        <span className="text-[11px] font-bold text-gray-500 uppercase tracking-widest">Progress</span>
        <span className="text-[11px] font-bold text-blue-400 uppercase tracking-widest">{percentage}%</span>
      </div>
      <div className="w-full bg-gray-900 rounded-full h-1.5 overflow-hidden border border-gray-800">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="bg-blue-600 h-full rounded-full shadow-[0_0_10px_rgba(37,99,235,0.3)]"
        />
      </div>
    </div>
  );
}

export default ProgressBar;
