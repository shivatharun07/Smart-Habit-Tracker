import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiHome, FiPlusCircle, FiBarChart2, FiLogOut, FiUser, FiLayers, FiSettings } from 'react-icons/fi';
import { AuthContext } from '../context/AuthContext';
import { motion } from 'framer-motion';

function Navbar() {
  const location = useLocation();
  const { user, logout } = useContext(AuthContext);
  
  const isActive = (path) => location.pathname === path;
  
  if (!user) return null;

  return (
    <nav className="sticky top-0 z-50 bg-[#030712]/80 backdrop-blur-xl border-b border-gray-800/50 selection:bg-blue-500/30">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="text-xl font-bold tracking-tighter text-white flex items-center gap-2.5 group">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
              <FiLayers className="text-white" size={18} />
            </div>
            <span>SurivaX</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex gap-1 items-center">
            {[
              { path: '/', label: 'Dashboard', icon: FiHome },
              { path: '/add-habit', label: 'Add Habit', icon: FiPlusCircle },
              { path: '/analytics', label: 'Analytics', icon: FiBarChart2 },
            ].map((link) => (
              <Link 
                key={link.path}
                to={link.path} 
                className={`flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  isActive(link.path) 
                  ? 'bg-blue-500/10 text-blue-400' 
                  : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
                }`}
              >
                <link.icon size={18} />
                {link.label}
              </Link>
            ))}
          </div>
          
          {/* User Profile & Actions */}
          <div className="flex items-center gap-5">
            <Link to="/profile" className="flex items-center gap-3.5 group pl-4 border-l border-gray-800">
              <div className="flex flex-col items-end hidden sm:flex">
                <span className="text-sm text-white font-bold group-hover:text-blue-400 transition-colors">{user.name || user.username}</span>
                <span className="text-[11px] font-bold text-gray-500 uppercase tracking-widest">Level {user.level}</span>
              </div>
              <div className="h-10 w-10 bg-gray-800 border border-gray-700 rounded-2xl flex items-center justify-center text-gray-400 group-hover:border-blue-500/50 group-hover:text-white transition-all overflow-hidden relative">
                 <FiUser size={20} />
              </div>
            </Link>
            
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={logout}
              className="text-gray-500 hover:text-red-400 p-2.5 rounded-xl hover:bg-red-500/10 transition-all"
              title="Sign Out"
            >
              <FiLogOut size={20} />
            </motion.button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
