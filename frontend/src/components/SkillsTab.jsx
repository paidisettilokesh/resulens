import React from 'react';
import {
    BookOpen, Sparkles, Loader2, Target, Zap, Clock,
    ArrowRight, ExternalLink, Library, Award,
    CheckCircle2, AlertCircle, FileSearch, Code
} from 'lucide-react';
import { motion } from 'framer-motion';

const SkillsTab = ({ runFeature, skillsData, loading, selectedRole }) => {
    return (
        <div className="space-y-12 animate-soft-fade pb-20">
            {/* HERO HEADER */}
            <div className="text-center relative p-12 rounded-[4rem] bg-cyan-50 dark:bg-cyan-500/10 text-[var(--text-primary)] overflow-hidden shadow-xl border border-cyan-100 dark:border-cyan-500/20 mb-12">
                <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full translate-x-32 -translate-y-32 blur-3xl" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/5 rounded-full -translate-x-20 translate-y-20 blur-3xl" />

                <div className="relative z-10">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--bg-surface)] border border-cyan-100 dark:border-cyan-500/20 mb-6 font-bold text-cyan-600 dark:text-cyan-400 shadow-sm">
                        <Sparkles size={14} />
                        <span className="text-[10px] font-bold uppercase tracking-widest">Personalized Growth Engine</span>
                    </div>
                    <h2 className="text-5xl font-bold mb-4 tracking-tighter text-[var(--text-primary)]">Learning <span className="text-cyan-600 dark:text-cyan-400 font-serif italic">Path</span></h2>
                    <p className="text-[var(--text-secondary)] text-lg font-medium max-w-2xl mx-auto italic">Strategic skill-gap analysis and zero-cost education roadmap for <span className="text-cyan-600 dark:text-cyan-400 font-bold">{selectedRole || 'your target position'}</span>.</p>

                    {!skillsData && (
                        <button
                            onClick={() => runFeature('skills')}
                            disabled={loading}
                            className="mt-10 btn-primary !px-16 !py-5 bg-cyan-600 hover:bg-cyan-700 shadow-xl shadow-cyan-100 active:scale-95 border-none"
                        >
                            {loading ? <Loader2 className="animate-spin" /> : <><FileSearch size={20} /> Generate Neural Roadmap</>}
                        </button>
                    )}
                </div>
            </div>

            {skillsData && (
                <div className="grid lg:grid-cols-12 gap-10 animate-fade-in">
                    {/* LEFT AREA: ROADMAP (8 COLS) */}
                    <div className="lg:col-span-8 space-y-10">
                        {/* THE ROADMAP CARDS */}
                        <div className="space-y-6">
                            {skillsData.roadmap?.map((item, i) => (
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    key={i}
                                    className="bg-[var(--bg-surface)] p-8 md:p-10 rounded-[3rem] border border-[var(--border-primary)] shadow-sm hover:shadow-xl hover:border-cyan-200 transition-all group relative overflow-hidden"
                                >
                                    <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity"><Library size={80} /></div>

                                    <div className="flex flex-col md:flex-row gap-8 relative z-10">
                                        <div className="flex-grow">
                                            <div className="flex items-center gap-3 mb-4">
                                                <span className={`px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${item.priority === 'High' ? 'bg-rose-500/10 text-rose-600' : 'bg-amber-500/10 text-amber-600'
                                                    }`}>
                                                    Priority: {item.priority}
                                                </span>
                                                <span className="px-4 py-1 rounded-full bg-cyan-500/10 text-cyan-600 text-[9px] font-black uppercase tracking-widest flex items-center gap-1">
                                                    <Clock size={10} /> {item.estimatedTime || 'Self-Paced'}
                                                </span>
                                            </div>

                                            <h3 className="text-3xl font-black text-[var(--text-primary)] mb-4 tracking-tight group-hover:text-cyan-600 transition-colors">
                                                {item.skill}
                                            </h3>

                                            <div className="flex flex-wrap gap-2 mb-8">
                                                {item.topics?.map((topic, idx) => (
                                                    <span key={idx} className="bg-[var(--bg-surface-secondary)] px-3 py-1.5 rounded-xl text-xs font-bold text-[var(--text-secondary)] border border-[var(--border-secondary)]">
                                                        {topic}
                                                    </span>
                                                ))}
                                            </div>

                                            <div className="grid md:grid-cols-2 gap-8 mb-8">
                                                <div className="space-y-4">
                                                    <h4 className="text-[10px] font-black text-cyan-600 dark:text-cyan-400 uppercase tracking-widest flex items-center gap-2">
                                                        <CheckCircle2 size={14} /> Structured Milestones
                                                    </h4>
                                                    <div className="space-y-3">
                                                        {item.milestones?.map((ms, msidx) => (
                                                            <div key={msidx} className="flex items-center gap-3">
                                                                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                                                                <p className="text-xs font-semibold text-[var(--text-secondary)]">{ms}</p>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                                <div className="p-6 bg-emerald-500/5 rounded-2xl border border-emerald-500/10">
                                                    <h4 className="text-[10px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                                                        <Code size={14} /> Practical Validation
                                                    </h4>
                                                    <p className="text-xs text-[var(--text-secondary)] font-medium italic leading-relaxed">"{item.projectIdea}"</p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="md:w-64 shrink-0 flex flex-col justify-center">
                                            <div className="bg-[var(--bg-surface-secondary)] p-6 rounded-[2rem] border border-[var(--border-secondary)] text-center group-hover:border-cyan-200 transition-all">
                                                <div className="mb-4">
                                                    <p className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-widest mb-1">Recommended On</p>
                                                    <p className="text-xl font-black text-[var(--text-primary)]">{item.learningSource}</p>
                                                </div>
                                                <a
                                                    href={item.sourceUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="w-full py-4 bg-cyan-600 hover:bg-cyan-700 text-white rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2 shadow-lg shadow-cyan-100 dark:shadow-none uppercase tracking-widest"
                                                >
                                                    <ExternalLink size={14} /> Free Access
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* RIGHT SIDEBAR (4 COLS) */}
                    <div className="lg:col-span-4 space-y-8">
                        {/* EXECUTIVE SUMMARY CARDS */}
                        <div className="bg-[var(--bg-surface)] p-10 rounded-[3.5rem] border border-[var(--border-primary)] shadow-xl relative overflow-hidden">
                            <h4 className="text-sm font-black text-cyan-600 dark:text-cyan-400 uppercase tracking-[0.2em] mb-10 flex items-center gap-3">
                                <Target size={20} /> Core Diagnosis
                            </h4>
                            <div className="p-8 bg-cyan-50 dark:bg-cyan-500/10 rounded-[2.5rem] border border-cyan-100 dark:border-cyan-500/20 mb-8 text-lg font-medium italic text-[var(--text-secondary)] leading-relaxed relative">
                                <div className="absolute top-4 left-4 opacity-10"><Zap size={40} className="text-cyan-600" /></div>
                                "{skillsData.overallGaps}"
                            </div>
                            <div className="flex flex-col gap-4">
                                <div className="flex items-center gap-4 p-5 bg-[var(--bg-surface-secondary)] rounded-2xl border border-[var(--border-secondary)]">
                                    <div className="w-10 h-10 bg-cyan-500/10 rounded-xl flex items-center justify-center text-cyan-600">
                                        <Award size={20} />
                                    </div>
                                    <span className="text-xs font-bold text-[var(--text-primary)]">Global Certification Alignment</span>
                                </div>
                                <div className="flex items-center gap-4 p-5 bg-[var(--bg-surface-secondary)] rounded-2xl border border-[var(--border-secondary)]">
                                    <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-600">
                                        <CheckCircle2 size={20} />
                                    </div>
                                    <span className="text-xs font-bold text-[var(--text-primary)]">Verified Free Resources</span>
                                </div>
                            </div>
                        </div>

                        {/* SUPPORT POD */}
                        <div className="bg-cyan-600 p-10 rounded-[3.5rem] text-white shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-12 opacity-10 select-none"><BookOpen size={150} /></div>
                            <h4 className="text-2xl font-bold mb-4 relative z-10">Continuous Upskilling</h4>
                            <p className="text-cyan-100 font-medium text-sm leading-relaxed mb-8 relative z-10 opacity-80">
                                Our neural engine scans Coursera, edX, and documentation portals to find the path of least resistance to your target role.
                            </p>
                            <button className="w-full py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-2xl border border-white/20 text-xs font-bold uppercase tracking-widest transition-all relative z-10">
                                Export Learning Log
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SkillsTab;

