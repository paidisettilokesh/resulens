import React from 'react';
import {
    Briefcase, Search, Globe, DollarSign, TrendingUp, MapPin,
    Loader2, Building2, Flame, Trophy, Percent, Monitor,
    Zap, Timer, BarChart3, ChevronRight, Sparkles
} from 'lucide-react';
import { getJobLinks } from '../utils/helpers';
import { motion } from 'framer-motion';

const MarketInsightsTab = ({
    runFeature, marketData,
    loading, selectedRole, location
}) => {
    return (
        <div className="space-y-12 animate-soft-fade pb-20">
            {/* HERO HEADER */}
            <div className="text-center relative p-12 rounded-[4rem] bg-cyan-50 dark:bg-cyan-500/10 text-[var(--text-primary)] overflow-hidden shadow-xl border border-cyan-100 dark:border-cyan-500/20 mb-12">
                <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full translate-x-32 -translate-y-32 blur-3xl" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/5 rounded-full -translate-x-20 translate-y-20 blur-3xl" />

                <div className="relative z-10">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--bg-surface)] border border-cyan-100 dark:border-cyan-500/20 mb-6 font-bold text-emerald-600 dark:text-emerald-400 shadow-sm">
                        <Sparkles size={14} />
                        <span className="text-[10px] font-bold uppercase tracking-widest">Global Economic Pulse</span>
                    </div>
                    <h2 className="text-5xl font-bold mb-4 tracking-tighter text-[var(--text-primary)]">Market Intelligence <span className="text-emerald-500 font-serif italic">2026</span></h2>
                    <p className="text-[var(--text-secondary)] text-lg font-medium max-w-2xl mx-auto italic">Deep-dive economic data, hiring trajectories, and algorithmic salary forecasts for <span className="text-cyan-600 dark:text-cyan-400 font-bold">{selectedRole || 'your profile'}</span>.</p>

                    {!marketData && (
                        <button
                            onClick={() => runFeature('market')}
                            disabled={loading}
                            className="mt-10 btn-primary !px-16 !py-5 bg-emerald-600 hover:bg-emerald-700 shadow-xl shadow-emerald-100 active:scale-95 border-none"
                        >
                            {loading ? <Loader2 className="animate-spin" /> : <><Globe size={20} /> Scan Global Market</>}
                        </button>
                    )}
                </div>
            </div>

            {marketData && (
                <div className="grid lg:grid-cols-12 gap-10 animate-fade-in">

                    {/* MAIN CONTENT AREA (8 COLS) */}
                    <div className="lg:col-span-8 space-y-10">

                        {/* PRIMARY MARKET DIAGNOSTICS */}
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="bg-[var(--bg-surface)] p-10 rounded-[3.5rem] border border-[var(--border-primary)] shadow-xl relative group overflow-hidden">
                                <div className="absolute top-0 right-0 p-10 opacity-[0.03] pointer-events-none group-hover:scale-110 transition-transform text-[var(--text-primary)]"><DollarSign size={100} /></div>
                                <span className="text-[10px] font-black text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-4 py-2 rounded-full uppercase tracking-widest mb-8 inline-block">2026 Salary Trajectory</span>
                                <div className="flex items-end gap-3 mb-10">
                                    <h3 className="text-4xl font-black text-[var(--text-primary)] leading-tight">
                                        {marketData.marketInsights?.salaryTrend || "Elite Competitive"}
                                    </h3>
                                </div>
                                <div className="p-6 bg-[var(--bg-surface-secondary)] rounded-3xl text-emerald-600 dark:text-emerald-400 relative border border-emerald-500/20 shadow-inner">
                                    <h4 className="font-bold text-[10px] mb-2 uppercase tracking-tight opacity-50">Market Demand</h4>
                                    <p className="text-xl font-bold">{marketData.marketInsights?.demand || "Exceptional"}</p>
                                </div>
                            </div>

                            <div className="bg-[var(--bg-surface)] p-10 rounded-[3.5rem] border border-[var(--border-primary)] shadow-xl">
                                <span className="text-[10px] font-black text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 px-4 py-2 rounded-full uppercase tracking-widest mb-10 inline-block">Growth & Connectivity</span>
                                <div className="space-y-8">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="p-3 bg-cyan-500/10 rounded-2xl text-cyan-600 dark:text-cyan-400"><TrendingUp size={20} /></div>
                                            <span className="text-sm font-black text-[var(--text-primary)]">Career Trajectory</span>
                                        </div>
                                        <span className="text-lg font-black text-emerald-600 dark:text-emerald-400">{marketData.marketInsights?.growthDirection || 'Vertical'}</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="p-3 bg-sky-500/10 rounded-2xl text-sky-600 dark:text-sky-400"><Monitor size={20} /></div>
                                            <span className="text-sm font-black text-[var(--text-primary)]">Remote Score</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <div className="w-24 h-2 bg-[var(--bg-surface-secondary)] rounded-full overflow-hidden">
                                                <div className="h-full bg-sky-500" style={{ width: `${marketData.stats?.remoteScore || 85}%` }} />
                                            </div>
                                            <span className="text-sm font-black text-sky-600 dark:text-sky-400">{marketData.stats?.remoteScore || 85}%</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="p-3 bg-rose-500/10 rounded-2xl text-rose-600 dark:text-rose-400"><Zap size={20} /></div>
                                            <span className="text-sm font-black text-[var(--text-primary)]">Entry Difficulty</span>
                                        </div>
                                        <span className="px-4 py-1.5 bg-rose-500/10 text-rose-600 dark:text-rose-400 text-[10px] font-black rounded-lg border border-rose-500/20 uppercase tracking-widest">{marketData.stats?.difficulty || 'Recruiter-Vetted'}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* STRATEGIC FEEDBACK */}
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="bg-[var(--bg-surface)] p-10 rounded-[3rem] border border-[var(--border-primary)] shadow-sm relative group overflow-hidden">
                                <div className="absolute top-0 right-0 p-10 opacity-[0.03] pointer-events-none group-hover:scale-110 transition-transform text-[var(--text-primary)]"><Trophy size={100} /></div>
                                <h4 className="font-black text-[var(--text-muted)] text-[10px] uppercase tracking-[0.2em] mb-8 flex items-center gap-2">
                                    High-Equity Skill Clusters
                                </h4>
                                <div className="space-y-4">
                                    {marketData.marketInsights?.topSkills?.map((skill, i) => (
                                        <div key={i} className="flex items-center gap-4 p-5 bg-[var(--bg-surface-secondary)] rounded-2xl border border-[var(--border-secondary)] hover:bg-[var(--bg-surface)] hover:shadow-lg transition-all">
                                            <div className="w-1.5 h-6 bg-emerald-500 rounded-full" />
                                            <span className="font-black text-[var(--text-primary)] text-sm uppercase italic">{skill}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* LEARNING ROADMAP PREVIEW */}
                            <div className="bg-cyan-50 dark:bg-cyan-500/10 p-10 rounded-[3rem] text-[var(--text-primary)] shadow-xl border border-cyan-100 dark:border-cyan-500/20 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl opacity-20" />
                                <h4 className="font-bold text-cyan-600 dark:text-cyan-400 text-[10px] uppercase tracking-[0.2em] mb-8 flex items-center gap-2">
                                    Strategic Skill-Up Track
                                </h4>
                                <div className="space-y-6">
                                    {marketData.learningPath?.roadmap?.map((item, i) => (
                                        <div key={i} className="relative pl-8 border-l-2 border-cyan-200 dark:border-cyan-500/20 group/item hover:border-cyan-500 dark:hover:border-cyan-400 transition-colors">
                                            <div className="absolute -left-[5px] top-0 w-2 h-2 bg-cyan-500 rounded-full" />
                                            <span className="text-[10px] font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-widest mb-1 block">{item.phase || item.skill}</span>
                                            <p className="text-sm font-bold text-[var(--text-secondary)]">{item.action || item.skill}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-8 pt-6 border-t border-cyan-100 dark:border-cyan-500/20">
                                    <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase block mb-1">Priority Target:</span>
                                    <p className="text-emerald-600 dark:text-emerald-400 font-bold italic">{marketData.learningPath?.prioritySkill}</p>
                                </div>
                            </div>
                        </div>

                        {/* LIVE OPPORTUNITIES FEED */}
                        <div className="bg-cyan-600 p-10 rounded-[3.5rem] text-white shadow-2xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-12 opacity-10 rotate-12 group-hover:rotate-45 transition-transform duration-1000"><Zap size={140} /></div>
                            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                                <div>
                                    <span className="text-[10px] font-bold text-cyan-100 uppercase tracking-widest mb-2 block">Market Entry Protocol</span>
                                    <h4 className="text-3xl font-bold mb-4">Active Hiring Channels</h4>
                                    <p className="text-cyan-50 font-medium opacity-80 max-w-md italic">"Connecting your updated profile to the highest response-rate job portals in {location}."</p>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    {getJobLinks(selectedRole, location).slice(0, 4).map((link, i) => (
                                        <a key={i} href={link.url} target="_blank" rel="noreferrer" className="p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 hover:bg-white/20 transition-all text-center group/link">
                                            <span className="text-[9px] font-bold uppercase text-cyan-100 block mb-1">{link.platform}</span>
                                            <ArrowRight size={14} className="mx-auto text-white group-hover/link:translate-x-1 transition-transform" />
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* SIDEBAR: MARKET CONTEXT (4 COLS) */}
                    <div className="lg:col-span-4 space-y-8">
                        <div className="bg-[var(--bg-surface-secondary)] p-10 rounded-[3.5rem] text-[var(--text-primary)] shadow-xl h-full flex flex-col border border-[var(--border-primary)]">
                            <div className="flex justify-between items-center mb-8 pb-6 border-b border-[var(--border-secondary)]">
                                <h3 className="text-2xl font-bold flex items-center gap-3">
                                    <div className="w-1.5 h-6 bg-emerald-500 rounded-full"></div>
                                    Live Context
                                </h3>
                                <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full animate-pulse border border-emerald-500/20">
                                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /> SCANNING
                                </div>
                            </div>

                            <div className="space-y-6 flex-grow">
                                <div className="p-8 bg-[var(--bg-surface)] rounded-[2.5rem] border border-[var(--border-primary)] shadow-sm">
                                    <Globe className="text-cyan-600 dark:text-cyan-400 mb-4" size={32} />
                                    <h4 className="text-lg font-bold mb-2">Regional Diagnostics</h4>
                                    <p className="text-[var(--text-secondary)] text-sm font-medium leading-relaxed italic">
                                        Analysis for <span className="text-cyan-600 dark:text-cyan-400 font-bold">{location}</span> indicates a {marketData.marketInsights?.demand?.toLowerCase().includes('high') ? 'highly competitive' : 'steady'} market for {selectedRole} professionals.
                                    </p>
                                </div>

                                <div className="p-8 bg-cyan-500/5 rounded-[2.5rem] border border-cyan-500/10 shadow-sm">
                                    <Briefcase className="text-cyan-600 dark:text-cyan-400 mb-4" size={32} />
                                    <h4 className="text-lg font-bold mb-2">Role Sustainability</h4>
                                    <p className="text-[var(--text-secondary)] text-sm font-medium leading-relaxed lowercase">
                                        PROJECTION: {marketData.marketInsights?.growthDirection || 'Stable growth with vertical mobility options.'}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-12 p-8 bg-[var(--bg-surface)] rounded-3xl border border-[var(--border-secondary)] text-center shadow-sm">
                                <MapPin size={24} className="mx-auto text-cyan-600 dark:text-cyan-400 mb-3" />
                                <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase block mb-1">Target Geography:</span>
                                <p className="text-sm font-bold text-[var(--text-primary)] uppercase tracking-widest">{location || 'Global/Remote'}</p>
                            </div>
                        </div>
                    </div>

                </div>
            )}
        </div>
    );
};

const ArrowRight = ({ size, className }) => <ChevronRight size={size} className={className} />;

export default MarketInsightsTab;


