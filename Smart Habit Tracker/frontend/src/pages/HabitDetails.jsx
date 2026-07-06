import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiCheckCircle, FiTrash2, FiCalendar, FiClock, FiActivity, FiAward, FiStar } from 'react-icons/fi';
import { HabitContext } from '../context/HabitContext';
import { getHabitById } from '../services/api';
import { motion } from 'framer-motion';
import { formatDateLocal } from '../utils/streakLogic';

function HabitDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { markHabitDone, removeHabit } = useContext(HabitContext);
  const [habit, setHabit] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHabitDetails = async () => {
      try {
        const data = await getHabitById(id);
        setHabit(data);
      } catch (err) {
        console.error('Error fetching habit details:', err);
        navigate('/');
      } finally {
        setLoading(false);
      }
    };
    fetchHabitDetails();
  }, [id, navigate]);

  const handleMarkDone = async () => {
    const today = formatDateLocal(new Date());
    const res = await markHabitDone(parseInt(id), today);
    if (res.success) {
      try {
        const fresh = await getHabitById(id);
        setHabit(fresh);
      } catch (err) {
        console.error('Failed to refresh habit after marking done', err);
      }
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this habit?')) {
      await removeHabit(parseInt(id));
      navigate('/');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#030712]">
        <div className="w-10 h-10 border-2 border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
      </div>
    );
  }

  if (!habit) return null;

  // Generate last 14 days
  const last14Days = [];
  for (let i = 13; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = formatDateLocal(date);
    const log = habit.logs?.find(l => l.date === dateStr);
    last14Days.push({
      date: dateStr,
      status: log?.status || 'pending',
      dayName: date.toLocaleDateString('en-US', { weekday: 'short' }),
      dayNum: date.getDate()
    });
  }

  const todayStr = formatDateLocal(new Date());
  const isDoneToday = habit.logs?.some(l => l.date === todayStr && l.status === 'done');

  return (
    <div className="min-h-screen bg-[#030712] py-12 selection:bg-blue-500/30">
      <div className="max-w-5xl mx-auto px-8">
        <motion.button
          whileHover={{ x: -4 }}
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-gray-500 hover:text-white mb-10 transition-colors font-bold text-sm tracking-tight"
        >
          <FiArrowLeft /> RETURN TO DASHBOARD
        </motion.button>

        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-[2.5rem] p-10 md:p-14 shadow-2xl relative overflow-hidden"
        >
          <div className="relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-start mb-12 gap-8 border-b border-gray-800/50 pb-12">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-[10px] font-bold text-blue-500 uppercase tracking-widest px-3 py-1 bg-blue-500/10 rounded-full border border-blue-500/20">
                    {habit.category}
                  </span>
                  <span className="flex items-center gap-1.5 text-gray-500 text-xs font-bold uppercase tracking-wider">
                    <FiClock size={14} /> {habit.frequency}
                  </span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">{habit.name}</h2>
                {habit.description && (
                  <p className="text-gray-400 text-lg max-w-2xl leading-relaxed">{habit.description}</p>
                )}
              </div>
              
              <div className="flex gap-4">
                <div className="bg-gray-950/50 border border-gray-800 px-6 py-4 rounded-2xl min-w-[140px]">
                  <div className="flex items-center gap-2 text-gray-500 mb-1">
                    <FiStar size={14} className="text-orange-500" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">Current</span>
                  </div>
                  <p className="text-2xl font-bold text-white tracking-tight">{habit.currentStreak} <span className="text-xs text-gray-500 font-medium tracking-normal">days</span></p>
                </div>
                <div className="bg-gray-950/50 border border-gray-800 px-6 py-4 rounded-2xl min-w-[140px]">
                  <div className="flex items-center gap-2 text-gray-500 mb-1">
                    <FiAward size={14} className="text-yellow-500" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">Record</span>
                  </div>
                  <p className="text-2xl font-bold text-white tracking-tight">{habit.longestStreak} <span className="text-xs text-gray-500 font-medium tracking-normal">days</span></p>
                </div>
              </div>
            </div>

            <div className="mb-14">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-2.5">
                  <FiActivity className="text-blue-500" /> Performance History
                </h3>
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">Last 14 Days</span>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-7 md:grid-cols-7 lg:grid-cols-14 gap-3">
                {last14Days.map((day, index) => (
                  <div key={index} className="text-center group">
                    <p className="text-[10px] font-bold text-gray-600 mb-2 group-hover:text-gray-400 transition-colors uppercase tracking-widest">
                      {day.dayName}
                    </p>
                    <div
                      className={`aspect-square rounded-xl flex items-center justify-center font-bold text-lg border transition-all duration-300 ${
                        day.status === 'done'
                          ? 'bg-blue-600/10 border-blue-600/50 text-blue-400'
                          : day.status === 'skipped'
                          ? 'bg-red-500/10 border-red-500/50 text-red-400'
                          : 'bg-gray-950 border-gray-800 text-gray-700'
                      }`}
                    >
                      {day.status === 'done' ? '✓' : '·'}
                    </div>
                    <p className="text-[11px] font-bold text-gray-600 mt-2">
                      {day.dayNum}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-5">
              {isDoneToday ? (
                <div className="flex-1 flex items-center justify-center gap-3 py-5 rounded-[1.25rem] font-bold text-base bg-[#198754] text-[#FFFFFF] shadow-xl shadow-green-900/20">
                  <FiCheckCircle size={20} /> COMPLETED FOR TODAY
                </div>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={handleMarkDone}
                  className="flex-1 flex items-center justify-center gap-3 py-5 rounded-[1.25rem] font-bold text-base bg-blue-600 text-white hover:bg-blue-500 shadow-xl shadow-blue-600/20 transition-all"
                >
                  <FiCheckCircle size={20} /> MARK AS COMPLETE
                </motion.button>
              )}
              <motion.button
                whileHover={{ scale: 1.01, backgroundColor: 'rgba(239, 68, 68, 0.05)' }}
                whileTap={{ scale: 0.99 }}
                onClick={handleDelete}
                className="flex items-center justify-center gap-3 px-10 py-5 bg-transparent border border-red-500/20 text-red-500/80 hover:text-red-500 hover:border-red-500/40 rounded-[1.25rem] font-bold text-base transition-all"
              >
                <FiTrash2 size={20} /> DELETE
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default HabitDetails;
