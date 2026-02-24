import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, RotateCcw, User, LogOut, ChevronDown, Sparkles, LayoutDashboard, Target, BarChart3, Rocket, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Header = ({ activeTab, setActiveTab, candidateName, analysis, resetAnalysis, triggerNewUpload, user, handleLogout }) => {
    const { theme, toggleTheme } = useTheme();
    const [scrolled, setScrolled] = useState(false);
    const [showProfileMenu, setShowProfileMenu] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);


    return (
        <header className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${scrolled ? 'py-4' : 'py-8'}`}>
            <div className="container-custom">
                <div className={`
                    relative bg-[var(--glass-bg)] backdrop-blur-2xl px-6 py-4 rounded-[2.5rem] border border-[var(--glass-border)] shadow-2xl flex items-center justify-between
                    ${scrolled ? 'shadow-premium' : ''}
                `} style={{ boxShadow: `0 8px 30px var(--shadow-color)` }}>
                    {/* Brand Section */}
                    <div className="flex items-center gap-10">
                        <div
                            className="flex items-center gap-3 cursor-pointer group"
                            onClick={() => setActiveTab('home')}
                        >
                            <div className="w-10 h-10 bg-cyan-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-cyan-100 group-hover:scale-110 group-active:scale-95 transition-all">
                                <Zap size={22} fill="currentColor" />
                            </div>
                            <div className="flex flex-col">
                                <span className="font-bold text-xl text-slate-800 tracking-tighter leading-none dark:text-white">ResuLens</span>
                                <span className="text-[9px] font-bold text-cyan-500 uppercase tracking-[0.2em] leading-none mt-0.5">AI Resume Intelligence</span>
                            </div>
                        </div>

                        {/* Theme Toggle */}
                        <button
                            onClick={toggleTheme}
                            className="p-2.5 rounded-xl bg-slate-100/50 text-slate-600 hover:bg-white hover:shadow-md transition-all active:scale-95 dark:bg-slate-800 dark:text-slate-400 dark:hover:text-white"
                            aria-label="Toggle Theme"
                        >
                            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
                        </button>
                    </div>

                    {/* Action Hub */}
                    <div className="flex items-center gap-4">
                        {analysis && activeTab !== 'home' && (
                            <div className="flex items-center gap-3">
                                {candidateName && (
                                    <div className="hidden xl:flex flex-col items-end px-4 border-r border-slate-200">
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Profile</span>
                                        <span className="text-xs font-bold text-cyan-600 italic">@{candidateName.replace(/\s+/g, '').toLowerCase()}</span>
                                    </div>
                                )}
                                <button
                                    onClick={triggerNewUpload}
                                    className="hidden sm:flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-2xl text-xs font-bold text-slate-700 hover:bg-slate-50 transition-all shadow-sm"
                                >
                                    <RotateCcw size={14} /> New Audit
                                </button>
                            </div>
                        )}

                        <div className="relative">
                            <button
                                onClick={() => setShowProfileMenu(!showProfileMenu)}
                                className="flex items-center gap-3 p-1.5 pr-4 bg-[var(--bg-surface)] border border-[var(--border-secondary)] rounded-2xl shadow-sm hover:scale-[1.02] transition-all"
                            >
                                <div className="w-9 h-9 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-sm border border-white/20">
                                    {user?.name?.charAt(0) || 'G'}
                                </div>
                                <div className="flex flex-col items-start text-left">
                                    <span className="text-[10px] font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-widest truncate max-w-[100px]">
                                        {analysis?.location || (user?.id === 'guest' ? 'Elite Access' : 'Verified')}
                                    </span>
                                    <span className="text-xs font-bold text-[var(--text-primary)] truncate max-w-[100px]">
                                        {candidateName || user?.name || 'Guest'}
                                    </span>
                                </div>
                                <ChevronDown className={`text-slate-400 transition-transform duration-300 ${showProfileMenu ? 'rotate-180' : ''}`} size={14} />
                            </button>

                            <AnimatePresence>
                                {showProfileMenu && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                        className="absolute right-0 mt-4 w-60 bg-[var(--bg-surface)] rounded-[2rem] shadow-2xl border border-[var(--border-primary)] p-3 z-50 overflow-hidden"
                                    >
                                        <div className="p-4 border-b border-[var(--border-primary)] mb-2">
                                            <p className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-widest mb-1">Signed in as</p>
                                            <p className="text-sm font-bold text-[var(--text-primary)] truncate">{user?.email || 'Guest Explorer'}</p>
                                        </div>
                                        <button
                                            onClick={handleLogout}
                                            className="w-full flex items-center gap-3 p-4 rounded-2xl text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-all font-bold text-xs"
                                        >
                                            <LogOut size={16} /> Sign Out of Portal
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;

