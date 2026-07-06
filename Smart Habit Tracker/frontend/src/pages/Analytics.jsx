import React, { useContext } from 'react';
import { Bar, Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { HabitContext } from '../context/HabitContext';
import { motion } from 'framer-motion';
import { FiTrendingUp, FiTarget, FiAward, FiStar, FiCheckCircle, FiActivity } from 'react-icons/fi';
import { formatDateLocal } from '../utils/streakLogic';

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend, Filler);

function Analytics() {
  const { habits } = useContext(HabitContext);

  // Calculate stats
  const totalHabits = habits.length;
  const totalCompletions = habits.reduce((sum, h) => sum + (h.logs?.filter(l => l.status === 'done').length || 0), 0);
  const bestHabit = habits.reduce((best, h) => (!best || (h.currentStreak || 0) > (best.currentStreak || 0)) ? h : best, null);

  // Generate weekly data (last 7 days)
  const weeklyLabels = [];
  const weeklyData = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = formatDateLocal(date);
    weeklyLabels.push(date.toLocaleDateString('en-US', { weekday: 'short' }));

    let completions = 0;
    habits.forEach(habit => {
      if (habit.logs?.some(log => log.date === dateStr && log.status === 'done')) {
        completions++;
      }
    });
    weeklyData.push(completions);
  }

  // Generate daily trend data (last 30 days)
  const monthlyLabels = [];
  const monthlyData = [];
  for (let i = 29; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = formatDateLocal(date);
    
    // Show only every 5th label to keep X-axis clean
    if (i % 5 === 0) {
      monthlyLabels.push(date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
    } else {
      monthlyLabels.push('');
    }

    let completedToday = 0;
    habits.forEach(habit => {
      if (habit.logs?.some(log => log.date === dateStr && log.status === 'done')) {
        completedToday++;
      }
    });

    const dailyRate = habits.length > 0 ? Math.round((completedToday / habits.length) * 100) : 0;
    monthlyData.push(dailyRate);
  }

  const weeklyChartData = {
    labels: weeklyLabels,
    datasets: [{
      label: 'Daily Completions',
      data: weeklyData,
      backgroundColor: 'rgba(37, 99, 235, 0.5)',
      hoverBackgroundColor: 'rgba(37, 99, 235, 0.8)',
      borderRadius: 12,
      barThickness: 32,
    }]
  };

  // Generate heatmap data (align with weeks)
  const heatmapDays = [];
  const now = new Date();
  
  // Find the most recent Sunday to start the grid (going back 52 weeks + current week days)
  const daysToShow = 364; // 52 weeks
  const startOffset = new Date(now);
  startOffset.setDate(now.getDate() - daysToShow);
  
  // To align rows with weekdays (Sun-Sat), we find the Sunday before or on the startOffset
  const startDate = new Date(startOffset);
  startDate.setDate(startDate.getDate() - startDate.getDay());

  // Generate days from that Sunday until today
  const dayCursor = new Date(startDate);
  while (dayCursor <= now) {
    const dateStr = formatDateLocal(dayCursor);
    let completions = 0;
    habits.forEach(habit => {
      if (habit.logs?.some(log => log.date === dateStr && log.status === 'done')) {
        completions++;
      }
    });
    heatmapDays.push({ date: dateStr, count: completions, dayOfWeek: dayCursor.getDay() });
    dayCursor.setDate(dayCursor.getDate() + 1);
  }

  // Group into weeks
  const weeks = [];
  let currentWeek = [];
  heatmapDays.forEach((day, i) => {
    currentWeek.push(day);
    if (day.dayOfWeek === 6 || i === heatmapDays.length - 1) {
      // If Saturday or last day, push week and start new one
      // Pad the first week if it doesn't start on Sunday
      if (weeks.length === 0 && day.dayOfWeek !== 6) {
        const padding = Array(7 - currentWeek.length).fill(null);
        weeks.push([...padding, ...currentWeek]);
      } else {
        // Pad the last week if it doesn't end on Saturday
        if (i === heatmapDays.length - 1 && day.dayOfWeek !== 6) {
          const padding = Array(6 - day.dayOfWeek).fill(null);
          weeks.push([...currentWeek, ...padding]);
        } else {
          weeks.push(currentWeek);
        }
      }
      currentWeek = [];
    }
  });

  const getHeatmapColor = (count) => {
    if (count === null || count === 0) return 'bg-gray-950/40 border border-white/5';
    if (count === 1) return 'bg-emerald-500/20 border border-emerald-500/10';
    if (count === 2) return 'bg-emerald-500/40 border border-emerald-500/20';
    if (count === 3) return 'bg-emerald-500/70 border border-emerald-500/30';
    return 'bg-emerald-500 border border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.3)]';
  };

  const monthlyChartData = {
    labels: monthlyLabels,
    datasets: [{
      label: 'Performance Rate (%)',
      data: monthlyData,
      borderColor: '#3b82f6',
      backgroundColor: 'rgba(37, 99, 235, 0.05)',
      fill: true,
      tension: 0.4,
      borderWidth: 3,
      pointBackgroundColor: '#3b82f6',
      pointBorderColor: '#fff',
      pointBorderWidth: 2,
      pointRadius: 6,
      pointHoverRadius: 8
    }]
  };


  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: '#0f172a',
        titleColor: '#f8fafc',
        bodyColor: '#94a3b8',
        borderColor: '#1e293b',
        borderWidth: 1,
        padding: 16,
        cornerRadius: 12,
        titleFont: { size: 14, weight: 'bold' },
        bodyFont: { size: 13 },
        displayColors: false,
      }
    },
    scales: {
      x: {
        grid: { display: false, drawBorder: false },
        ticks: { color: '#475569', font: { family: "'Inter', sans-serif", size: 11, weight: '600' } }
      },
      y: {
        grid: { color: '#1e293b', borderDash: [4, 4], drawBorder: false },
        ticks: { color: '#475569', font: { family: "'Inter', sans-serif", size: 11, weight: '600' } }
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] py-12 selection:bg-blue-500/30">
      <div className="max-w-7xl mx-auto px-8">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center gap-2 text-blue-500 font-bold text-xs uppercase tracking-[0.2em] mb-3">
            <FiActivity /> Data Insights
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-3">Performance Analytics</h1>
          <p className="text-gray-500 font-medium">Quantitative analysis of your habitual evolution.</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { title: 'Registered Habits', value: totalHabits, icon: <FiTarget size={22} />, color: 'blue' },
            { title: 'Total Completions', value: totalCompletions, icon: <FiCheckCircle size={22} />, color: 'emerald' },
            { 
              title: 'Peak Performance', 
              value: bestHabit ? `${bestHabit.currentStreak || 0}d` : '0d', 
              subtitle: bestHabit ? bestHabit.name : 'No active streaks',
              icon: <FiAward size={22} />, 
              color: 'orange' 
            }
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-[2rem] p-8"
            >
              <div className="flex items-center justify-between mb-6">
                <div className={`p-3 rounded-2xl bg-${stat.color}-500/10 text-${stat.color}-500`}>
                  {stat.icon}
                </div>
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{stat.title}</span>
              </div>
              <p className="text-4xl font-bold text-white tracking-tighter mb-2">{stat.value}</p>
              {stat.subtitle && <p className="text-sm text-gray-500 font-medium truncate">{stat.subtitle}</p>}
            </motion.div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-[2.5rem] p-10"
          >
            <div className="flex items-center justify-between mb-10">
              <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-2.5">
                <FiTrendingUp className="text-blue-500" /> Weekly Distribution
              </h3>
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">7 Day Variance</span>
            </div>
            <div className="h-72">
              <Bar data={weeklyChartData} options={chartOptions} />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-[2.5rem] p-10"
          >
            <div className="flex items-center justify-between mb-10">
              <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-2.5">
                <FiActivity className="text-blue-500" /> Progression Curve
              </h3>
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">30 Day Daily Trend</span>
            </div>
            <div className="h-72">
              <Line data={monthlyChartData} options={chartOptions} />
            </div>
          </motion.div>
        </div>

        {/* Activity Heatmap */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card rounded-[2.5rem] p-10 mb-12 overflow-hidden relative"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-[100px]" />
          
          <div className="flex items-center justify-between mb-10 relative z-10">
            <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-2.5">
              <FiActivity className="text-emerald-500" /> Activity Pulse
            </h3>
            <div className="flex items-center gap-3 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
              <span>Less</span>
              <div className="flex gap-1.5">
                {[0, 1, 2, 3, 4].map(v => <div key={v} className={`w-3 h-3 rounded-sm ${getHeatmapColor(v)}`} />)}
              </div>
              <span>More</span>
            </div>
          </div>

          <div className="relative z-10 overflow-x-auto pb-4 custom-scrollbar">
            <div className="flex gap-1.5 min-w-max">
              {weeks.map((week, weekIndex) => (
                <div key={weekIndex} className="flex flex-col gap-1.5">
                  {week.map((day, dayIndex) => (
                    <div 
                      key={dayIndex} 
                      className={`w-3.5 h-3.5 rounded-sm transition-all duration-300 hover:scale-150 hover:z-20 cursor-pointer ${getHeatmapColor(day ? day.count : null)}`}
                      title={day ? `${day.date}: ${day.count} habits` : 'No data'}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-[2.5rem] p-10"
        >
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-xl font-bold text-white tracking-tight">Granular Performance</h3>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{habits.length} Metrics</span>
          </div>
          
          {habits.length === 0 ? (
            <div className="py-20 text-center border border-dashed border-gray-800 rounded-3xl">
              <p className="text-gray-500 font-medium">No performance data available for analysis.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {habits.map((habit, index) => {
                const completionRate = habit.logs?.length ?
                  Math.round((habit.logs.filter(l => l.status === 'done').length / habit.logs.length) * 100) : 0;

                return (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    key={habit.id} 
                    className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 bg-gray-950/50 border border-gray-800 rounded-[1.5rem] hover:border-blue-500/30 transition-all group"
                  >
                    <div className="mb-4 sm:mb-0">
                      <h4 className="font-bold text-lg text-white mb-1 group-hover:text-blue-400 transition-colors tracking-tight">{habit.name}</h4>
                      <span className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">
                        {habit.category}
                      </span>
                    </div>
                    <div className="flex items-center gap-10 w-full sm:w-auto">
                      <div className="flex-1 sm:flex-none">
                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2.5">Stability</p>
                        <div className="flex items-center gap-4">
                          <div className="w-24 h-1.5 bg-gray-900 rounded-full overflow-hidden border border-gray-800">
                            <motion.div 
                              initial={{ width: 0 }}
                              whileInView={{ width: `${completionRate}%` }}
                              className="h-full bg-blue-600" 
                            ></motion.div>
                          </div>
                          <span className="font-bold text-blue-400 text-sm w-10">{completionRate}%</span>
                        </div>
                      </div>
                      <div className="text-right hidden md:block">
                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2.5">Momentum</p>
                        <p className="font-bold text-white flex items-center justify-end gap-2">
                          <FiStar className="text-orange-500" /> {habit.currentStreak || 0}d
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

export default Analytics;
