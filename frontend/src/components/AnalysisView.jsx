import React from 'react';
import {
    Loader2, AlertTriangle, Download, Zap, Briefcase, FileText,
    ArrowRight, Edit3, BookOpen, CheckCircle, Globe, Layout,
    ShieldCheck, Target, Award, TrendingUp, BarChart3, Fingerprint, MapPin, MessageSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { downloadPDF, downloadTextFile, copyToClipboard, getJobLinks, getCourseLink } from '../utils/helpers';

const AnalysisView = ({
    analysis, loading, error, file, selectedRole, customRole, candidateName,
    setActiveTab, isHistoryView, onBack, user
}) => {

    if (!analysis) {
        return (
            <div className="min-h-[600px] flex flex-col items-center justify-center bg-[var(--bg-surface-secondary)] rounded-[4rem] border-2 border-dashed border-[var(--border-secondary)]">
                {loading ? (
                    <div className="text-center space-y-8">
                        <div className="relative inline-block">
                            <div className="w-24 h-24 border-4 border-cyan-500/20 border-t-cyan-600 rounded-full animate-spin" />
                            <Fingerprint size={48} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-cyan-600 animate-pulse" />
                        </div>
                        <div>
                            <h2 className="text-4xl font-black text-[var(--text-primary)] tracking-tighter mb-2">Neural Extraction Active</h2>
                            <p className="text-[var(--text-secondary)] font-medium">Deconstructing {file?.name || 'document'} for {selectedRole || 'target'} role...</p>
                        </div>
                    </div>
                ) : error ? (
                    <div className="text-rose-500 text-center p-12 max-w-xl">
                        <div className="w-20 h-20 bg-rose-50 dark:bg-rose-500/10 rounded-[2rem] flex items-center justify-center mx-auto mb-6 border border-rose-100 shadow-xl shadow-rose-200/50">
                            <AlertTriangle size={40} />
                        </div>
                        <h2 className="text-3xl font-black text-[var(--text-primary)] mb-4 tracking-tight">Analysis Interrupted</h2>
                        <div className="bg-[var(--bg-surface)] p-6 rounded-3xl border border-rose-100 shadow-sm mb-8 text-sm font-bold text-[var(--text-secondary)] leading-relaxed italic">
                            "{error}"
                        </div>
                        <button onClick={() => setActiveTab('home')} className="btn-primary !py-4 !px-10 !rounded-2xl shadow-xl shadow-cyan-200 active:scale-95 transition-all">Re-initialize Session</button>
                    </div>
                ) : (
                    <button onClick={() => setActiveTab('home')} className="group flex items-center gap-3 text-cyan-600 font-black text-lg hover:gap-5 transition-all">
                        Return to Control Center <ArrowRight />
                    </button>
                )}
            </div>
        );
    }

    const jobLinks = getJobLinks(selectedRole === 'Other' ? customRole : selectedRole, analysis.location || 'India');

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            id="analysis-report"
            className="pb-20 space-y-8"
        >
            {/* 1. ELITE COMMAND HEADER */}
            <div className="flex flex-col md:flex-row justify-between items-end gap-6 bg-gradient-to-r from-[var(--bg-surface)] to-[var(--bg-surface-secondary)] p-12 rounded-[3.5rem] border border-[var(--border-primary)] shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-cyan-600/5 blur-[120px] -translate-y-1/2 translate-x-1/2" />

                <div className="relative z-10 space-y-4">
                    <div className="flex items-center gap-3">
                        {isHistoryView && (
                            <button onClick={onBack || (() => setActiveTab('history'))} className="p-3 bg-[var(--bg-surface)] rounded-xl border border-[var(--border-secondary)] text-[var(--text-muted)] hover:text-cyan-600 transition-all">
                                <ArrowRight className="rotate-180" size={20} />
                            </button>
                        )}
                        <div className="px-4 py-1.5 bg-cyan-600/10 text-cyan-600 text-[10px] font-black uppercase tracking-[0.3em] rounded-full border border-cyan-600/20">
                            Neural Diagnostics Active
                        </div>
                    </div>
                    <h1 className="text-6xl font-black text-[var(--text-primary)] tracking-tighter leading-none">
                        Career <span className="text-cyan-600">Intelligence</span> Report
                    </h1>
                    <p className="text-[var(--text-secondary)] font-medium text-lg max-w-2xl">
                        A comprehensive architectural breakdown of your professional profile for the <span className="font-black text-[var(--text-primary)] text-cyan-600 underline decoration-cyan-200 underline-offset-4">{selectedRole === 'Other' ? customRole : selectedRole}</span> position.
                    </p>
                </div>

                <div className="relative z-10 flex gap-4">
                    <button onClick={() => downloadPDF('analysis-report', `Analysis-${candidateName}`)} className="btn-primary !rounded-2xl !py-4 !px-8 flex items-center gap-3 shadow-xl shadow-cyan-500/20">
                        <Download size={20} /> Download PDF
                    </button>
                </div>
            </div>

            {/* 2. TOP TIER INTELLIGENCE BLOCKS */}
            <div className="grid lg:grid-cols-3 gap-8">
                {/* IDENTITY & SUMMARY HUB */}
                <div className="lg:col-span-2 grid md:grid-cols-2 gap-8">
                    {/* IDENTITY CARD */}
                    <div className="bg-[var(--bg-surface)] p-10 rounded-[3rem] border border-[var(--border-primary)] shadow-xl flex flex-col justify-between group">
                        <div className="flex items-start justify-between mb-8">
                            <div className="w-20 h-20 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-[1.5rem] flex items-center justify-center text-3xl font-black text-white shadow-lg group-hover:scale-110 transition-transform">
                                {candidateName ? candidateName.charAt(0) : 'E'}
                            </div>
                            <div className="text-right">
                                <div className="flex items-center gap-2 justify-end text-emerald-500 font-bold text-[10px] uppercase tracking-widest mb-1">
                                    <ShieldCheck size={14} /> Profile Verified
                                </div>
                                <div className="flex items-center gap-2 justify-end text-[var(--text-muted)] text-[10px] font-bold uppercase tracking-widest">
                                    <MapPin size={12} /> {analysis.location || 'Remote/Global'}
                                </div>
                            </div>
                        </div>
                        <div>
                            <h2 className="text-3xl font-black text-[var(--text-primary)] tracking-tight mb-2">{candidateName || 'Professional Lead'}</h2>
                            <p className="text-[var(--text-muted)] font-black uppercase text-[10px] tracking-widest bg-[var(--bg-surface-secondary)] px-4 py-2 rounded-full inline-block">
                                {selectedRole === 'Other' ? customRole : selectedRole}
                            </p>
                        </div>
                    </div>

                    {/* STRATEGIC SUMMARY */}
                    <div className="bg-cyan-600 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden group">
                        <MessageSquare className="absolute top-6 right-6 opacity-20" size={40} />
                        <h4 className="text-[10px] font-black uppercase tracking-[0.3em] opacity-60 mb-6">Executive Abstract</h4>
                        <p className="text-lg font-medium leading-relaxed italic relative z-10">
                            "{analysis.summary}"
                        </p>
                    </div>
                </div>

                {/* KPI METRICS */}
                <div className="bg-[var(--bg-surface)] p-10 rounded-[3rem] border border-[var(--border-primary)] shadow-xl space-y-8">
                    <h4 className="text-[10px] font-black text-[var(--text-muted)] uppercase tracking-[0.3em]">Critical Benchmarks</h4>
                    <div className="grid grid-cols-2 gap-6">
                        <div className="text-center p-6 bg-[var(--bg-surface-secondary)] rounded-3xl border border-[var(--border-secondary)] group hover:border-cyan-500 transition-all">
                            <div className="text-4xl font-black text-cyan-600 mb-1 group-hover:scale-110 transition-transform">{analysis.atsScore}%</div>
                            <p className="text-[9px] font-bold text-[var(--text-muted)] uppercase tracking-widest">ATS Score</p>
                        </div>
                        <div className="text-center p-6 bg-[var(--bg-surface-secondary)] rounded-3xl border border-[var(--border-secondary)] group hover:border-emerald-500 transition-all">
                            <div className="text-4xl font-black text-emerald-500 mb-1 group-hover:scale-110 transition-transform">{analysis.jobMatchScore}%</div>
                            <p className="text-[9px] font-bold text-[var(--text-muted)] uppercase tracking-widest">Market Fit</p>
                        </div>
                    </div>
                    <div className="p-6 bg-cyan-500/5 rounded-2xl border border-cyan-500/10 flex items-center justify-between">
                        <span className="text-[10px] font-black text-cyan-600 uppercase tracking-widest">Verdict</span>
                        <span className="text-xs font-black text-[var(--text-primary)] uppercase">{analysis.jobMatchAnalysis?.recruiterVerdict || 'Elite Match'}</span>
                    </div>
                </div>
            </div>

            {/* 3. DIAGNOSTIC DECOMPOSITION */}
            <div className="bg-[var(--bg-surface)] rounded-[3.5rem] border border-[var(--border-primary)] shadow-xl overflow-hidden">
                <div className="grid lg:grid-cols-12">
                    <div className="lg:col-span-12 p-12 border-b border-[var(--border-secondary)] flex items-center justify-between">
                        <div>
                            <h3 className="text-3xl font-black text-[var(--text-primary)] tracking-tight">Neural Diagnosis</h3>
                            <p className="text-[var(--text-secondary)] font-medium">Internal logic processing of parsing architecture and semantic relevance.</p>
                        </div>
                        <div className="w-16 h-16 bg-cyan-600/10 rounded-2.5xl flex items-center justify-center text-cyan-600">
                            <BarChart3 size={32} />
                        </div>
                    </div>

                    <div className="lg:col-span-7 p-12 space-y-8 border-r border-[var(--border-secondary)]">
                        <h4 className="text-[10px] font-black text-cyan-600 uppercase tracking-[0.3em]">Logic Reasoning</h4>
                        <div className="grid sm:grid-cols-2 gap-8">
                            {Object.entries(analysis.atsAnalysis?.reasoning || {}).map(([key, value]) => (
                                <div key={key} className="space-y-2">
                                    <div className="flex items-center gap-2 text-[10px] font-black text-[var(--text-muted)] uppercase tracking-widest">
                                        <div className="w-1 h-1 bg-cyan-500 rounded-full" />
                                        {key.replace(/([A-Z])/g, ' $1')}
                                    </div>
                                    <p className="text-sm font-bold text-[var(--text-primary)] pl-3 border-l-2 border-cyan-500/20">{value}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="lg:col-span-5 p-12 bg-[var(--bg-surface-secondary)] space-y-8">
                        <h4 className="text-[10px] font-black text-rose-500 uppercase tracking-[0.3em]">Actionable Optimizations</h4>
                        <div className="space-y-4">
                            {analysis.atsAnalysis?.suggestions?.map((s, i) => (
                                <div key={i} className="flex gap-4 p-5 bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-secondary)] shadow-sm hover:translate-x-2 transition-all group">
                                    <div className="w-6 h-6 rounded-lg bg-emerald-500 text-white flex items-center justify-center shrink-0">
                                        <CheckCircle size={14} />
                                    </div>
                                    <p className="text-sm text-[var(--text-primary)] font-bold group-hover:text-cyan-600 transition-colors">{s}</p>
                                </div>
                            ))}
                        </div>
                        <button onClick={() => setActiveTab('studio')} className="w-full btn-primary !rounded-2xl !py-5 flex items-center justify-center gap-3 active:scale-95 transition-all text-[11px] font-black uppercase tracking-widest shadow-xl shadow-cyan-500/10">
                            <Edit3 size={18} /> Re-Architect Resume Structural Logic
                        </button>
                    </div>
                </div>
            </div>

            {/* 4. COMPETENCY FRAMEWORK */}
            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-[var(--bg-surface)] rounded-[3.5rem] border border-[var(--border-primary)] shadow-xl p-12 space-y-10">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-3xl font-black text-[var(--text-primary)] tracking-tight">Competency Matrix</h3>
                            <p className="text-[var(--text-secondary)] font-medium">Benchmarked skill categories against top-tier expectations.</p>
                        </div>
                        <div className="px-6 py-2 bg-emerald-500/10 rounded-full text-emerald-500 text-[10px] font-black uppercase tracking-widest border border-emerald-500/20">Skill Density Alpha</div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-8">
                        {analysis.competencyMatrix?.map((item, i) => (
                            <div key={i} className="p-6 bg-[var(--bg-surface-secondary)] rounded-3xl border border-[var(--border-secondary)] relative group">
                                <div className="flex justify-between items-center mb-4">
                                    <h5 className="font-black text-xs uppercase tracking-tight text-[var(--text-primary)]">{item.skill}</h5>
                                    <span className="text-[10px] font-black text-cyan-600 bg-cyan-500/10 px-3 py-1 rounded-full uppercase">{item.level}/10</span>
                                </div>
                                <div className="w-full h-1.5 bg-[var(--border-secondary)] rounded-full overflow-hidden mb-4">
                                    <motion.div initial={{ width: 0 }} animate={{ width: `${item.level * 10}%` }} className="h-full bg-cyan-600 rounded-full" />
                                </div>
                                <div className="flex justify-between text-[9px] font-black uppercase text-[var(--text-muted)]">
                                    <span className="italic opacity-60">Benchmark: {item.benchmark}</span>
                                    <span className="text-emerald-500">{item.category}</span>
                                </div>
                                <div className="mt-4 pt-4 border-t border-[var(--border-secondary)] text-[10px] font-bold text-[var(--text-secondary)] leading-relaxed italic opacity-0 h-0 group-hover:opacity-100 group-hover:h-auto transition-all overflow-hidden">
                                    "{item.gap}"
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="space-y-8">
                    {/* SKILL CAPITAL */}
                    <div className="bg-[var(--bg-surface)] p-10 rounded-[3rem] border border-[var(--border-primary)] shadow-xl h-full">
                        <h4 className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.3em] mb-8">Validated Skill Capital</h4>
                        <div className="flex flex-wrap gap-2">
                            {analysis.jobMatchAnalysis?.skillMatch?.matched?.map((s, i) => (
                                <span key={i} className="px-4 py-2 bg-emerald-500/10 text-emerald-500 text-[10px] font-bold rounded-xl uppercase tracking-widest border border-emerald-500/20 shadow-sm transition-all hover:scale-105 cursor-default group">
                                    <Zap size={10} className="inline mr-1 opacity-50 group-hover:opacity-100" /> {s}
                                </span>
                            ))}
                        </div>
                        <div className="mt-12 pt-8 border-t border-[var(--border-secondary)]">
                            <h4 className="text-[10px] font-black text-[var(--text-muted)] uppercase tracking-[0.3em] mb-6">Strategic Gap Analysis</h4>
                            <div className="flex flex-wrap gap-2">
                                {analysis.jobMatchAnalysis?.skillMatch?.missing?.map((s, i) => (
                                    <span key={i} className="px-4 py-2 bg-[var(--bg-surface-secondary)] text-[var(--text-muted)] text-[10px] font-bold rounded-xl uppercase tracking-widest border border-[var(--border-secondary)] italic">
                                        ? {s}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* 5. EXECUTION INSIGHTS */}
            <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-[var(--bg-surface)] rounded-[3.5rem] p-12 border border-emerald-500/20 shadow-xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-12 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity"><Award size={150} /></div>
                    <div className="relative z-10">
                        <h4 className="text-2xl font-black text-[var(--text-primary)] mb-8 flex items-center gap-4">
                            <div className="w-2 h-8 bg-emerald-500 rounded-full" /> Execution Superpowers
                        </h4>
                        <div className="space-y-6">
                            {analysis.mobileAnalysis?.superpowers?.map((s, i) => (
                                <div key={i} className="group/item">
                                    <span className="text-lg font-black text-emerald-600 block mb-1 group-hover/item:translate-x-2 transition-transform">{s.split(':')[0]}</span>
                                    <p className="text-[11px] font-bold text-[var(--text-secondary)] leading-relaxed italic opacity-80 pl-4 border-l-2 border-emerald-500/20">
                                        {s.split(':')[1] || 'Quantifiable strength verified via neural analysis.'}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="bg-[var(--bg-surface)] rounded-[3.5rem] p-12 border border-rose-500/20 shadow-xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-12 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity"><Target size={150} /></div>
                    <div className="relative z-10">
                        <h4 className="text-2xl font-black text-[var(--text-primary)] mb-8 flex items-center gap-4">
                            <div className="w-2 h-8 bg-rose-500 rounded-full" /> Critical Gaps & Risks
                        </h4>
                        <div className="space-y-6">
                            {analysis.mobileAnalysis?.demerits?.map((s, i) => (
                                <div key={i} className="group/item">
                                    <span className="text-lg font-black text-rose-500 block mb-1 group-hover/item:translate-x-2 transition-transform">{s.split(':')[0]}</span>
                                    <p className="text-[11px] font-bold text-[var(--text-secondary)] leading-relaxed italic opacity-80 pl-4 border-l-2 border-rose-500/20">
                                        {s.split(':')[1] || 'Potential recruitment blocker identified. Recommended for immediate mitigation.'}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* 6. CAREER ACCELERATION ROADMAP */}
            <div className="bg-gradient-to-br from-cyan-900 via-cyan-800 to-cyan-950 rounded-[4rem] p-16 text-white shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-white opacity-[0.03] rotate-12 translate-x-1/2" />

                <div className="relative z-10 grid lg:grid-cols-[1fr_2fr] gap-16 items-center">
                    <div>
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-6 border border-white/10">
                            Growth Expedition
                        </div>
                        <h3 className="text-5xl font-black tracking-tighter mb-6 leading-tight">Strategic Learning Path</h3>
                        <p className="text-cyan-100/70 text-lg font-medium leading-relaxed mb-10">
                            Execute these targeted curriculum modules to bridge critical gaps and transition your profile into the Elite 1%.
                        </p>
                        <div className="flex items-center gap-6">
                            <div className="p-4 bg-white/10 rounded-2xl border border-white/10 backdrop-blur-xl">
                                <BookOpen size={30} className="text-white" />
                            </div>
                            <div>
                                <div className="text-4xl font-black">{analysis.recommendedCourses?.length || 0}</div>
                                <div className="text-[10px] font-bold uppercase tracking-widest opacity-60">Verified Paths</div>
                            </div>
                        </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                        {analysis.recommendedCourses?.map((course, i) => (
                            <a
                                key={i}
                                href={getCourseLink(course.title, course.platform)}
                                target="_blank"
                                rel="noreferrer"
                                className="p-8 bg-white/5 rounded-[2.5rem] border border-white/10 hover:bg-white/10 hover:border-white/20 hover:scale-[1.03] transition-all group"
                            >
                                <div className="flex justify-between items-start mb-6">
                                    <span className="text-[9px] font-black uppercase tracking-widest bg-cyan-500/30 px-3 py-1.5 rounded-full border border-cyan-400/20 group-hover:bg-cyan-500 transition-colors">
                                        {course.platform}
                                    </span>
                                    <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                                </div>
                                <h5 className="text-xl font-bold leading-tight mb-4 group-hover:text-cyan-200 transition-colors">{course.title}</h5>
                                <div className="flex items-center gap-4 text-[10px] font-bold opacity-60">
                                    <TrendingUp size={14} /> {course.timeEstimate || 'Flexible Duration'}
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            {/* PORTAL LINKS */}
            <div className="flex flex-wrap justify-center gap-4 pt-10">
                {jobLinks.map(s => (
                    <a key={s.platform} href={s.url} target="_blank" rel="noreferrer" className="flex items-center gap-3 px-8 py-4 bg-[var(--bg-surface)] border border-[var(--border-primary)] rounded-full text-xs font-black uppercase tracking-widest text-[var(--text-muted)] hover:text-cyan-600 hover:border-cyan-600 shadow-sm transition-all hover:shadow-xl">
                        <Globe size={16} /> Apply on {s.platform}
                    </a>
                ))}
            </div>
        </motion.div>
    );
};

export default AnalysisView;


