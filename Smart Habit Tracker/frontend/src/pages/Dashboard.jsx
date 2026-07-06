import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSearch, FiPlus, FiFilter, FiActivity, FiArrowRight } from 'react-icons/fi';
import HabitCard from '../components/HabitCard';
import { getTodayDate } from '../utils/streakLogic';
import { HabitContext } from '../context/HabitContext';
import { motion, AnimatePresence } from 'framer-motion';

function Dashboard() {
  const navigate = useNavigate();
  const { habits, loading, markHabitDone, removeHabit } = useContext(HabitContext);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const handleMarkDone = async (id) => {
    const today = getTodayDate();
    await markHabitDone(id, today);
  };

  const categories = ['All', ...new Set(habits.map(h => h.category))];
  const trimmedSearch = search.trim().toLowerCase();
  const today = getTodayDate();

  const filteredHabits = habits.filter(habit => {
    const matchesSearch = habit.name.toLowerCase().includes(trimmedSearch);
    const isDoneToday = habit.logs && habit.logs.some(log => log.date === today && log.status === 'done');
    const matchesCategory = categoryFilter === 'All' || habit.category === categoryFilter;
    
    let matchesStatus = true;
    if (filter === 'Completed Today') matchesStatus = isDoneToday;
    if (filter === 'Not Completed Today') matchesStatus = !isDoneToday;
    
    return matchesSearch && matchesStatus && matchesCategory;
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#030712]">
        <div className="relative w-12 h-12">
          <div className="absolute inset-0 rounded-full border-2 border-blue-500/20"></div>
          <div className="absolute inset-0 rounded-full border-t-2 border-blue-500 animate-spin"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#030712] py-12 selection:bg-blue-500/30">
      <div className="max-w-7xl mx-auto px-8">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 gap-6"
        >
          <div>
            <div className="flex items-center gap-2 text-blue-500 font-bold text-xs uppercase tracking-[0.2em] mb-3">
              <FiActivity /> Performance Overview
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-3">
              Your Dashboard
            </h1>
            <p className="text-gray-500 font-medium">Precision tracking for your daily evolution.</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/add-habit')}
            className="flex items-center gap-2.5 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-2xl shadow-xl shadow-blue-500/10 transition-all font-bold text-sm"
          >
            <FiPlus size={20} /> New Habit
          </motion.button>
        </motion.div>

        {/* Filters & Search */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col md:flex-row gap-4 mb-12"
        >
          <div className="flex-1 relative group">
            <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-blue-400 transition-colors" size={18} />
            <input
              type="text"
              placeholder="Filter habits by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-14 pr-6 py-4 bg-gray-900/50 border border-gray-800 rounded-2xl text-white placeholder:text-gray-600 focus:outline-none focus:border-blue-500/50 transition-all text-sm"
            />
          </div>
          
          <div className="flex gap-4">
            <div className="relative group min-w-[180px]">
              <FiFilter className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-blue-400 transition-colors" size={16} />
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full pl-12 pr-10 py-4 bg-gray-900/50 border border-gray-800 rounded-2xl text-white focus:outline-none focus:border-blue-500/50 transition-all text-sm appearance-none cursor-pointer"
              >
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
            
            <div className="relative group min-w-[180px]">
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="w-full px-6 py-4 bg-gray-900/50 border border-gray-800 rounded-2xl text-white focus:outline-none focus:border-blue-500/50 transition-all text-sm appearance-none cursor-pointer"
              >
                <option value="All">All Status</option>
                <option value="Completed Today">Completed</option>
                <option value="Not Completed Today">Pending</option>
              </select>
            </div>
          </div>
        </motion.div>

        {/* Habits Grid */}
        {habits.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-32 bg-gray-900/20 rounded-[2.5rem] border border-gray-800 backdrop-blur-sm"
          >
            <div className="w-20 h-20 bg-blue-500/10 rounded-3xl flex items-center justify-center mx-auto mb-8 text-blue-500">
              <FiPlus size={40} />
            </div>
            <h2 className="text-2xl font-bold text-white mb-3">Initialize your routine</h2>
            <p className="text-gray-500 mb-10 max-w-sm mx-auto font-medium">Start your journey by defining your first high-performance habit.</p>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/add-habit')}
              className="bg-white text-black px-10 py-4 rounded-2xl shadow-2xl font-bold flex items-center gap-2 mx-auto transition-all"
            >
              Start Now <FiArrowRight />
            </motion.button>
          </motion.div>
        ) : filteredHabits.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-32 bg-gray-900/10 rounded-[2.5rem] border border-dashed border-gray-800"
          >
            <FiSearch className="mx-auto text-gray-700 mb-6" size={48} />
            <p className="text-xl font-bold text-gray-500">No matching parameters</p>
            <p className="text-gray-600 mt-2 text-sm">Refine your search or filters to see results.</p>
            <button 
              onClick={() => { setSearch(''); setFilter('All'); setCategoryFilter('All'); }}
              className="mt-8 text-blue-500 hover:text-blue-400 font-bold text-sm underline underline-offset-4"
            >
              Reset Filters
            </button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode='popLayout'>
              {filteredHabits.map((habit) => (
                <HabitCard
                  key={habit.id}
                  habit={habit}
                  onMarkDone={handleMarkDone}
                  onDelete={removeHabit}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
