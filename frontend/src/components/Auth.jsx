import React, { useState } from 'react';
import axios from 'axios';
import { User, Lock, Mail, ArrowRight, Loader2, Zap } from 'lucide-react';

export default function Auth({ onLogin, backendUrl }) {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const endpoint = isLogin ? '/auth/login' : '/auth/signup';
            const payload = isLogin ? { email, password } : { email, password, name };
            const { data } = await axios.post(`${backendUrl}${endpoint}`, payload);
            onLogin(data);
        } catch (err) {
            const errorMsg = err.response?.data?.error || 'Authentication failed';
            if (!isLogin && errorMsg.toLowerCase().includes('already exists')) {
                setError('User already exists! Switching to Login...');
                setTimeout(() => {
                    setIsLogin(true);
                    setError('');
                }, 1500);
            } else {
                setError(errorMsg);
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--bg-app)] p-6 relative overflow-hidden transition-colors duration-300">
            {/* Subtle Elite Accents */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 -z-10" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 -z-10" />

            <div className="mb-12 text-center space-y-3">
                <div className="flex items-center justify-center gap-3 text-cyan-600 mb-2">
                    <div className="w-12 h-12 bg-[var(--bg-surface)] rounded-2xl flex items-center justify-center shadow-xl border border-cyan-100 dark:border-cyan-500/20">
                        <Zap size={28} fill="currentColor" />
                    </div>
                    <span className="text-3xl font-bold text-[var(--text-primary)] tracking-tighter">ResuLens</span>
                </div>
                <h2 className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-[0.3em]">AI-Powered Career Intelligence</h2>
            </div>

            <div className="bg-[var(--glass-bg)] backdrop-blur-2xl max-w-md w-full rounded-[2.5rem] border border-[var(--glass-border)] shadow-2xl p-12 transition-all animate-fade-up">
                <div className="mb-10 text-center space-y-2">
                    <h3 className="text-3xl font-bold text-[var(--text-primary)] tracking-tight">
                        {isLogin ? 'Sign In' : 'Join Elite'}
                    </h3>
                    <p className="text-[var(--text-secondary)] text-sm font-medium">
                        {isLogin ? 'Access your professional diagnostic portal.' : 'Start engineering your new identity today.'}
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {!isLogin && (
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-widest ml-1">Full Name</label>
                            <div className="relative group">
                                <User className="absolute left-5 top-4 text-[var(--text-muted)] group-focus-within:text-cyan-500 transition-colors" size={20} />
                                <input
                                    type="text"
                                    required
                                    value={name}
                                    onChange={e => setName(e.target.value)}
                                    className="input-field pl-14"
                                    placeholder="John Doe"
                                />
                            </div>
                        </div>
                    )}

                    <div className="space-y-2">
                        <label className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-widest ml-1">Email Address</label>
                        <div className="relative group">
                            <Mail className="absolute left-5 top-4 text-[var(--text-muted)] group-focus-within:text-cyan-500 transition-colors" size={20} />
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                className="input-field pl-14"
                                placeholder="you@company.com"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-widest ml-1">Password</label>
                        <div className="relative group">
                            <Lock className="absolute left-5 top-4 text-[var(--text-muted)] group-focus-within:text-cyan-500 transition-colors" size={20} />
                            <input
                                type="password"
                                required
                                minLength={6}
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                className="input-field pl-14"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    {error && (
                        <div className="bg-rose-50 text-rose-600 text-[11px] font-bold p-4 rounded-2xl text-center border border-rose-100 animate-pulse">
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary w-full shadow-cyan-200/50"
                    >
                        {loading ? <Loader2 className="animate-spin" size={22} /> : (isLogin ? 'Sign In' : 'Create Account')}
                    </button>

                    <div className="flex items-center gap-4 py-2">
                        <div className="h-px bg-[var(--border-primary)] flex-grow" />
                        <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-[0.3em]">OR</span>
                        <div className="h-px bg-[var(--border-primary)] flex-grow" />
                    </div>

                    <button
                        type="button"
                        onClick={() => onLogin({ id: 'guest', name: 'Guest User' })}
                        className="btn-secondary w-full py-4 text-sm font-bold border-[var(--border-primary)] shadow-sm dark:bg-slate-800 dark:border-slate-700 dark:text-cyan-400"
                    >
                        Explore as Guest
                    </button>
                </form>

                <div className="mt-12 text-center pt-8 border-t border-[var(--border-primary)]">
                    <p className="text-[var(--text-muted)] text-sm font-medium">
                        {isLogin ? "New to ResuLens?" : "Already have an account?"}
                        <button
                            onClick={() => setIsLogin(!isLogin)}
                            className="text-cyan-600 dark:text-cyan-400 font-bold ml-2 hover:text-cyan-700 transition-colors"
                        >
                            {isLogin ? 'Join the Elite' : 'Sign In Now'}
                        </button>
                    </p>
                </div>
            </div>

            <div className="mt-16 flex items-center gap-8 opacity-40">
                {['Privacy', 'Security', 'Compliance'].map(l => (
                    <span key={l} className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{l}</span>
                ))}
            </div>
        </div>
    );
}

