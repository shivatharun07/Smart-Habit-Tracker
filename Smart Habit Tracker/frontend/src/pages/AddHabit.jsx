import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiTarget, FiAlignLeft, FiTag, FiClock, FiCheck, FiLayers } from 'react-icons/fi';
import { HabitContext } from '../context/HabitContext';
import { motion } from 'framer-motion';

function AddHabit() {
  const navigate = useNavigate();
  const { addHabit } = useContext(HabitContext);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'Health',
    frequency: 'daily'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const categories = ['Health', 'Work', 'Learning', 'Fitness', 'Personal', 'Other'];
  const frequencies = ['daily', 'weekly', 'monthly'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    const res = await addHabit(formData);
    if (res.success) {
      navigate('/');
    } else {
      setError(res.error || 'Failed to initialize habit');
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-[#030712] py-12 selection:bg-blue-500/30">
      <div className="max-w-3xl mx-auto px-8">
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
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-blue-600/10 border border-blue-500/20 rounded-2xl flex items-center justify-center text-blue-500">
                <FiLayers size={24} />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white tracking-tight">Create New Habit</h1>
                <p className="text-gray-500 text-sm font-medium">Define parameters for your next routine evolution.</p>
              </div>
            </div>

            {error && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-2xl mb-8 text-sm font-medium text-center"
              >
                {error}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Name Input */}
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                  <FiTarget className="text-blue-500" /> Habit Title
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Strategic Reading, Physical Conditioning"
                  className="w-full bg-gray-950 border border-gray-800 rounded-2xl px-6 py-4 text-white placeholder:text-gray-700 focus:outline-none focus:border-blue-500/50 transition-all text-base font-medium"
                />
              </div>

              {/* Category & Frequency Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="flex items-center gap-2 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                    <FiTag className="text-blue-500" /> Classification
                  </label>
                  <div className="relative group">
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className="w-full bg-gray-950 border border-gray-800 rounded-2xl pl-6 pr-12 py-4 text-white appearance-none focus:outline-none focus:border-blue-500/50 transition-all text-base font-medium cursor-pointer"
                    >
                      {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                    </select>
                    <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-600">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="flex items-center gap-2 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                    <FiClock className="text-blue-500" /> Frequency
                  </label>
                  <div className="relative group">
                    <select
                      name="frequency"
                      value={formData.frequency}
                      onChange={handleChange}
                      className="w-full bg-gray-950 border border-gray-800 rounded-2xl pl-6 pr-12 py-4 text-white appearance-none focus:outline-none focus:border-blue-500/50 transition-all text-base font-medium cursor-pointer"
                    >
                      {frequencies.map(freq => (
                        <option key={freq} value={freq}>{freq.charAt(0).toUpperCase() + freq.slice(1)}</option>
                      ))}
                    </select>
                    <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-600">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Description Input */}
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                  <FiAlignLeft className="text-blue-500" /> Objective Details (Optional)
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Define the primary objective and success criteria for this habit."
                  rows="4"
                  className="w-full bg-gray-950 border border-gray-800 rounded-2xl px-6 py-4 text-white placeholder:text-gray-700 focus:outline-none focus:border-blue-500/50 transition-all resize-none text-base font-medium"
                ></textarea>
              </div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                type="submit"
                disabled={isSubmitting}
                className="w-full flex justify-center items-center gap-3 bg-blue-600 hover:bg-blue-500 text-white font-bold py-5 px-6 rounded-2xl shadow-2xl shadow-blue-600/20 transition-all mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <><FiCheck size={22} /> INITIALIZE HABIT</>
                )}
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default AddHabit;
