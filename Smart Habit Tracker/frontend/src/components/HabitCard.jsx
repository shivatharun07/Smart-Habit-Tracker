import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiTrash2, FiEye, FiCheckCircle, FiStar, FiAward, FiMoreVertical } from 'react-icons/fi';
import ProgressBar from './ProgressBar';
import { getCompletionPercentage, getTodayDate } from '../utils/streakLogic';
import { motion } from 'framer-motion';

function HabitCard({ habit, onMarkDone, onDelete }) {
  const navigate = useNavigate();
  const [isMarking, setIsMarking] = useState(false);
  const percentage = getCompletionPercentage(habit);
  const today = getTodayDate();
  const isDoneToday = habit.logs && habit.logs.some(log => log.date === today && log.status === 'done');
  
  const handleMark = async (e) => {
    e.stopPropagation();
    setIsMarking(true);
    await onMarkDone(habit.id);
    setIsMarking(false);
  };

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
      className="glass-card rounded-[2.5rem] p-10 relative group overflow-hidden"
    >
      {/* Dynamic Background Glow */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-500/10 rounded-full blur-[80px] group-hover:bg-blue-500/20 transition-colors duration-500" />
      <div className="flex justify-between items-start mb-6">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-bold text-blue-500 uppercase tracking-widest px-2.5 py-1 bg-blue-500/10 rounded-full border border-blue-500/20">
              {habit.category}
            </span>
          </div>
          <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight leading-tight group-hover:text-blue-400 transition-colors">
            {habit.name}
          </h3>
        </div>
        <button
          onClick={(e) => { e.stopPropagation(); onDelete(habit.id); }}
          className="text-gray-600 hover:text-red-400 p-2 rounded-xl hover:bg-red-500/10 transition-all ml-4"
          title="Delete Habit"
        >
          <FiTrash2 size={18} />
        </button>
      </div>
      
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-gray-950/50 border border-gray-800 px-4 py-3 rounded-2xl">
          <div className="flex items-center gap-2 text-gray-500 mb-1">
            <FiStar size={14} className={habit.currentStreak > 0 ? "text-orange-500" : "text-gray-600"} />
            <span className="text-[10px] font-bold uppercase tracking-wider">Current</span>
          </div>
          <p className="text-lg font-bold text-white tracking-tight">{habit.currentStreak} <span className="text-xs text-gray-500 font-medium">days</span></p>
        </div>
        
        <div className="bg-gray-950/50 border border-gray-800 px-4 py-3 rounded-2xl">
          <div className="flex items-center gap-2 text-gray-500 mb-1">
            <FiAward size={14} className="text-yellow-500" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Record</span>
          </div>
          <p className="text-lg font-bold text-white tracking-tight">{habit.longestStreak} <span className="text-xs text-gray-500 font-medium">days</span></p>
        </div>
      </div>
      
      <div className="mb-8">
        <ProgressBar percentage={percentage} />
      </div>
      
      <div className="flex gap-3">
        {isDoneToday ? (
          <div className="flex-1 flex items-center justify-center gap-2.5 py-4 rounded-2xl font-bold text-sm bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.1)]">
            <FiCheckCircle size={18} /> Optimized
          </div>
        ) : (
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleMark}
            disabled={isMarking}
            className="flex-1 flex items-center justify-center gap-2.5 py-4 rounded-2xl font-bold text-sm bg-blue-600 text-white hover:bg-blue-500 shadow-xl shadow-blue-600/20 hover:shadow-blue-600/40 transition-all duration-300"
          >
            {isMarking ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <FiCheckCircle size={18} /> Check In
              </>
            )}
          </motion.button>
        )}
        <motion.button
          whileHover={{ backgroundColor: 'rgba(30,41,59,0.8)' }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate(`/habits/${habit.id}`)}
          className="flex items-center justify-center gap-2 px-6 py-4 bg-slate-800/50 text-slate-300 rounded-2xl transition-all font-bold text-sm border border-slate-700/50 hover:text-white backdrop-blur-sm"
        >
          <FiEye size={18} />
        </motion.button>
      </div>
    </motion.div>
  );
}

export default HabitCard;
