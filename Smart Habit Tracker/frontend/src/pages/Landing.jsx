import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { FiCheckCircle, FiTrendingUp, FiAward, FiZap, FiShield, FiBarChart2, FiTarget, FiStar, FiArrowRight, FiChevronDown, FiActivity, FiLayers, FiLock } from 'react-icons/fi';

/* ───── Refined Animated Counter ───── */
function AnimatedCounter({ target, suffix = '', duration = 1.5 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [inView, target, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

/* ───── Sleek Feature Card (Bento Style) ───── */
function BentoCard({ icon: Icon, title, description, className, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className={`bg-gray-900/40 backdrop-blur-sm border border-gray-800 rounded-3xl p-8 hover:border-blue-500/30 transition-all duration-300 group ${className}`}
    >
      <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-6 text-blue-400 group-hover:scale-110 transition-transform duration-300">
        <Icon size={24} />
      </div>
      <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{title}</h3>
      <p className="text-gray-400 leading-relaxed text-sm lg:text-base">{description}</p>
    </motion.div>
  );
}

/* ───── Professional Landing ───── */
export default function Landing() {
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, -50]);

  const features = [
    { icon: FiTarget, title: 'Precision Tracking', description: 'Advanced logging for daily, weekly, or specific custom intervals with intelligent adaptive routines.', className: 'md:col-span-1' },
    { icon: FiActivity, title: 'Growth Analytics', description: 'High-fidelity visualizations of your progress, streaks, and performance metrics in real-time.', className: 'md:col-span-2' },
    { icon: FiAward, title: 'Merit System', description: 'A sophisticated gamification engine that rewards consistency with XP and achievement milestones.', className: 'md:col-span-2' },
    { icon: FiLock, title: 'Enterprise Security', description: 'End-to-end encryption for your personal data with secure JWT-based authentication.', className: 'md:col-span-1' },
  ];

  return (
    <div className="min-h-screen bg-[#030712] text-white font-sans selection:bg-blue-500/30">
      
      {/* ── Background Elements ── */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-600/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay" />
      </div>

      {/* ── Minimalist Navbar ── */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed top-0 w-full z-50 bg-[#030712]/80 backdrop-blur-xl border-b border-gray-800/50"
      >
        <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold tracking-tighter text-white flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <FiLayers className="text-white" size={18} />
            </div>
            SurivaX
          </Link>
          <div className="hidden md:flex gap-10 items-center text-sm font-medium text-gray-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-white transition-colors">Process</a>
            <a href="#stats" className="hover:text-white transition-colors">Impact</a>
          </div>
          <div className="flex gap-4 items-center">
            <Link to="/login" className="text-sm font-semibold text-gray-300 hover:text-white transition-colors px-4 py-2">
              Sign In
            </Link>
            <Link to="/register">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-white text-black font-bold px-6 py-2.5 rounded-full text-sm shadow-xl hover:shadow-white/10 transition-all"
              >
                Get Started
              </motion.div>
            </Link>
          </div>
        </div>
      </motion.nav>

      {/* ── Refined Hero Section ── */}
      <motion.section style={{ opacity: heroOpacity, y: heroY }} className="relative pt-44 pb-20 px-8">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 text-blue-400 px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase mb-10"
          >
            <FiActivity size={14} /> Productivity Optimized
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-6xl md:text-8xl font-bold tracking-tight mb-8 leading-[1.1] text-white"
          >
            Master your routine <br />
            <span className="text-gray-500">with precision.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            The professional-grade habit tracker for high-performers. Build consistency through data-driven insights and a refined gamification engine.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-5 justify-center mb-24"
          >
            <Link to="/register">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-blue-600 text-white font-bold text-lg px-10 py-4 rounded-2xl shadow-2xl shadow-blue-500/20 flex items-center gap-3 justify-center"
              >
                Create Account <FiArrowRight />
              </motion.div>
            </Link>
            <Link to="/login">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gray-800/40 backdrop-blur-md border border-gray-800 text-white font-bold text-lg px-10 py-4 rounded-2xl hover:bg-gray-800/60 transition-all flex items-center gap-3 justify-center"
              >
                Sign In
              </motion.div>
            </Link>
          </motion.div>

          {/* Sleek Dashboard Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="relative mx-auto max-w-5xl"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent z-20 pointer-events-none" />
            <div className="bg-[#0f172a]/80 backdrop-blur-2xl border border-gray-800 rounded-3xl p-1 shadow-[0_0_100px_rgba(37,99,235,0.1)]">
              <div className="bg-[#030712] rounded-[22px] overflow-hidden">
                {/* Mock header */}
                <div className="flex items-center px-6 py-4 border-b border-gray-800 bg-[#030712]/50">
                  <div className="flex gap-2 mr-6">
                    <div className="w-3 h-3 rounded-full bg-gray-800" />
                    <div className="w-3 h-3 rounded-full bg-gray-800" />
                    <div className="w-3 h-3 rounded-full bg-gray-800" />
                  </div>
                  <div className="bg-gray-900 h-6 w-48 rounded-md flex items-center px-3">
                    <div className="w-full h-2 bg-gray-800 rounded-full" />
                  </div>
                </div>
                {/* Mock content */}
                <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 text-left">
                      <div className="w-8 h-8 bg-blue-500/20 rounded-lg mb-4" />
                      <div className="h-4 w-24 bg-gray-700 rounded-full mb-3" />
                      <div className="h-3 w-32 bg-gray-800 rounded-full mb-6" />
                      <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden">
                        <motion.div 
                          className="h-full bg-blue-600" 
                          initial={{ width: 0 }} 
                          animate={{ width: `${60 + i*10}%` }} 
                          transition={{ duration: 1.5, delay: 1.2 + i*0.2 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* ── Features Bento Grid ── */}
      <section id="features" className="py-32 px-8 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Built for performance.</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">Every detail is meticulously crafted to ensure your habit formation is seamless and effective.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <BentoCard key={f.title} {...f} delay={i * 0.1} />
          ))}
        </div>
      </section>

      {/* ── Impact Stats ── */}
      <section id="stats" className="py-32 bg-blue-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.05] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-white">
            {[
              { value: 12500, suffix: '+', label: 'Active Users' },
              { value: 950, suffix: 'K', label: 'Habits Completed' },
              { value: 99.9, suffix: '%', label: 'Uptime' },
              { value: 24, suffix: '/7', label: 'Consistency' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <p className="text-5xl font-black mb-2 tracking-tighter">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-blue-100 font-semibold text-sm uppercase tracking-widest">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final Action ── */}
      <section className="py-44 px-8 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-3xl mx-auto relative z-10">
          <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">Ready to evolve?</h2>
          <p className="text-gray-400 text-xl mb-12 leading-relaxed">Join the high-performers tracking their growth with SurivaX. Create your account in seconds.</p>
          <Link to="/register">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-3 bg-white text-black font-bold text-xl px-12 py-5 rounded-3xl shadow-2xl hover:shadow-white/20 transition-all"
            >
              Get Started Free <FiArrowRight size={24} />
            </motion.div>
          </Link>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-gray-900 py-20 px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <Link to="/" className="text-2xl font-bold tracking-tighter text-white flex items-center gap-2 opacity-50 hover:opacity-100 transition-opacity">
            <div className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center">
              <FiLayers className="text-white" size={18} />
            </div>
            SurivaX
          </Link>
          <div className="flex gap-12 text-sm font-medium text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Security</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
          <p className="text-gray-600 text-xs">© {new Date().getFullYear()} SurivaX. Professional Edition.</p>
        </div>
      </footer>
    </div>
  );
}
