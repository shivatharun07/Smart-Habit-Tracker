import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiStar, FiAward, FiInfo, FiShield, FiActivity, FiZap, FiTarget } from 'react-icons/fi';
import { getBadges } from '../services/api';

const Profile = () => {
  const { user } = useContext(AuthContext);
  const [badges, setBadges] = useState([]);
  const [loadingBadges, setLoadingBadges] = useState(true);

  useEffect(() => {
    const fetchBadges = async () => {
      try {
        const data = await getBadges();
        setBadges(data);
      } catch (err) {
        console.error('Failed to fetch badges:', err);
      } finally {
        setLoadingBadges(false);
      }
    };
    if (user) fetchBadges();
  }, [user]);

  const iconMap = {
    FiStar: <FiStar />,
    FiActivity: <FiActivity />,
    FiShield: <FiShield />,
    FiAward: <FiAward />,
    FiZap: <FiZap />
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#030712]">
        <div className="w-10 h-10 border-2 border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
      </div>
    );
  }

  // Calculate XP progress to next level
  const nextLevelXP = user.level * 100;
  const currentLevelBaseXP = (user.level - 1) * 100;
  const xpIntoCurrentLevel = user.xp - currentLevelBaseXP;
  const xpNeededForCurrentLevel = nextLevelXP - currentLevelBaseXP;
  const progressPercentage = Math.min(100, Math.max(0, (xpIntoCurrentLevel / xpNeededForCurrentLevel) * 100));

  return (
    <div className="min-h-screen bg-[#030712] py-16 selection:bg-blue-500/30">
      <div className="max-w-6xl mx-auto px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-14"
        >
          <div className="flex items-center gap-2 text-blue-500 font-bold text-xs uppercase tracking-[0.2em] mb-3">
            <FiUser /> Identity Management
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-3">User Profile</h1>
          <p className="text-gray-500 font-medium">Manage your professional identity and track progression.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Professional Identity Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="lg:col-span-1 glass-card rounded-[2.5rem] p-10 flex flex-col items-center shadow-2xl relative overflow-hidden"
          >
            <div className="absolute -top-12 -left-12 w-32 h-32 bg-blue-600/10 rounded-full blur-3xl" />
            
            <div className="w-32 h-32 rounded-[2rem] bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-500 mb-8 shadow-inner relative z-10">
              <FiUser size={48} />
            </div>
            
            <h2 className="text-2xl font-bold text-white mb-1 tracking-tight text-center">{user.name || user.username}</h2>
            <p className="text-blue-500/60 font-bold text-xs uppercase tracking-widest mb-10">@{user.username}</p>
            
            <div className="w-full space-y-4 pt-8 border-t border-white/5">
              <div className="flex items-center gap-4 text-gray-400">
                <div className="w-10 h-10 rounded-xl bg-black/20 border border-white/5 flex items-center justify-center text-gray-500">
                  <FiMail size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">Email Address</p>
                  <p className="text-sm font-medium text-gray-300 truncate">{user.email || 'Not verified'}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Performance & Progression */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2 space-y-8"
          >
            {/* Progression Engine */}
            <div className="glass-card rounded-[2.5rem] p-10 shadow-2xl relative overflow-hidden">
              <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-blue-600/5 rounded-full blur-3xl" />
              
              <div className="flex items-center justify-between mb-10 relative z-10">
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-500">
                    <FiActivity size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Rank Progression</p>
                    <h3 className="text-2xl font-bold text-white tracking-tight">Level {user.level}</h3>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Total XP</p>
                  <p className="text-2xl font-bold text-blue-500 tracking-tight">{user.xp}</p>
                </div>
              </div>
              
              <div className="relative z-10">
                <div className="flex justify-between text-[11px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-4">
                  <span>Current Milestone</span>
                  <span className="text-blue-400">{nextLevelXP} XP Threshold</span>
                </div>
                <div className="h-3 bg-black/40 rounded-full overflow-hidden border border-white/5">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercentage}%` }}
                    transition={{ duration: 1.5, ease: [0.23, 1, 0.32, 1] }}
                    className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 shadow-[0_0_20px_rgba(37,99,235,0.4)]"
                  />
                </div>
                <p className="text-center text-[10px] font-bold text-gray-600 uppercase tracking-widest mt-6">
                  {nextLevelXP - user.xp} XP required for Level {user.level + 1}
                </p>
              </div>
            </div>

            {/* Platform Insights */}
            <div className="glass-card rounded-[2.5rem] p-10">
              <h3 className="text-lg font-bold text-white mb-4 tracking-tight flex items-center gap-2.5">
                <FiTarget className="text-blue-500" /> Progression System
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed font-medium">
                SurivaX utilizes a sophisticated merit-based progression engine. Consistency in habit execution generates Experience Points (XP), which contribute to your overall level. Maintain high stability ratings to unlock advanced achievements and platform privileges.
              </p>
            </div>
          </motion.div>

        </div>

        {/* Merit Achievements */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-16"
        >
          <div className="flex items-center justify-between mb-10 px-4">
            <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-3">
              <FiAward className="text-blue-500" /> Merit Achievements
            </h2>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{badges.length} Unlocked</span>
          </div>

          {loadingBadges ? (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="h-44 bg-gray-900/50 rounded-[2rem] border border-gray-800 animate-pulse" />
              ))}
            </div>
          ) : badges.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {badges.map((badge, index) => (
                <motion.div 
                  key={badge.id}
                  whileHover={{ y: -4, borderColor: 'rgba(37,99,235,0.3)' }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * index }}
                  className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-[2rem] p-8 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-gray-950 border border-gray-800 flex items-center justify-center mb-6 text-gray-500 group-hover:bg-blue-600/10 group-hover:text-blue-400 group-hover:border-blue-500/20 transition-all">
                    {React.cloneElement(iconMap[badge.icon_url] || <FiAward />, { size: 22 })}
                  </div>
                  
                  <h3 className="text-base font-bold text-white mb-2 tracking-tight">{badge.name}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed mb-6 font-medium">{badge.description}</p>
                  
                  <div className="text-[9px] uppercase tracking-[0.2em] font-bold text-gray-600">
                    Granted: {new Date(badge.awarded_at).toLocaleDateString()}
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="bg-gray-900/20 border border-dashed border-gray-800 rounded-[2.5rem] p-20 text-center">
              <div className="w-16 h-16 bg-gray-950 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-gray-800">
                <FiAward className="text-gray-700" size={24} />
              </div>
              <h3 className="text-lg font-bold text-gray-500 mb-2 tracking-tight">No achievements registered</h3>
              <p className="text-gray-600 text-sm max-w-xs mx-auto font-medium">
                Consistent execution of daily objectives is required to unlock platform achievements.
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
