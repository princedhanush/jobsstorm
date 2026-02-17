"use client";

import React, { useState } from 'react';
import { CreditCard, Loader2, Download, CheckCircle, AlertTriangle, Sparkles, Eye, Lock } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';

export function LuxurySubscriptionCard() {
    const { user } = useAuth();
    const [generating, setGenerating] = useState(false);

    const isPremium = user?.subscriptionStatus === 'active';

    const handleViewProfile = () => {
        if (!isPremium) return;
        setGenerating(true);
        // Simulate a small delay for effect
        setTimeout(() => {
            setGenerating(false);
            window.open('/eprofile/view', '_blank');
        }, 800);
    };

    return (
        <div className="relative group perspective-1000 w-full">
            {/* Card Container - Removed fixed aspect ratio, added min-height */}
            <div className="relative w-full rounded-2xl transition-all duration-500 transform hover:scale-[1.02] hover:rotate-1 min-h-[280px] flex flex-col">

                {/* Background Gradients & Glassmorphism */}
                <div className={`absolute inset-0 rounded-2xl shadow-2xl overflow-hidden border border-slate-700/50 ${isPremium ? "bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" : "bg-slate-900 grayscale"}`}>
                    <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
                    <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl"></div>
                    <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl"></div>
                </div>

                {/* Card Content */}
                <div className="relative h-full p-6 flex flex-col justify-between text-white gap-6">

                    {/* Header */}
                    <div className="flex justify-between items-start">
                        <div>
                            {/* Brand Logo Style */}
                            <h3 className="text-xl font-bold tracking-tight flex items-center gap-2">
                                <Sparkles className={`w-5 h-5 ${isPremium ? "text-yellow-400" : "text-slate-500"}`} />
                                <span>Jobs<span className="text-indigo-400">Storm</span></span>
                            </h3>
                            <p className="text-[10px] text-slate-400 tracking-[0.2em] uppercase mt-1">Global Identity Access</p>
                        </div>
                        {isPremium ? (
                            <CreditCard className="w-8 h-8 text-slate-400/50" />
                        ) : (
                            <Lock className="w-8 h-8 text-slate-500" />
                        )}
                    </div>

                    {/* Chip */}
                    <div className={`w-12 h-9 rounded shadow-inner border flex items-center justify-center overflow-hidden relative ${isPremium ? "bg-gradient-to-br from-yellow-200 to-yellow-500 border-yellow-600/30" : "bg-slate-700 border-slate-600"}`}>
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/circuit-board.png')] opacity-30"></div>
                    </div>

                    {/* Status Section (Middle) */}
                    <div>
                        <label className="text-xs text-slate-400 uppercase tracking-wider mb-1 block">Status</label>
                        <div className="relative">
                            <div className={`w-full bg-slate-800/50 border border-slate-600/50 rounded-lg px-4 py-2 text-lg font-mono tracking-widest ${isPremium ? "text-emerald-400" : "text-slate-500"}`}>
                                {isPremium ? "PREMIUM ACTIVE" : "FREE TIER"}
                            </div>
                        </div>
                    </div>

                    {/* Footer / Actions */}
                    <div className="flex flex-col sm:flex-row justify-between items-end gap-4">
                        <div>
                            <p className="text-[10px] text-slate-300 uppercase tracking-wider mb-1 font-semibold opacity-80">Candidate Name</p>
                            <p className="font-medium tracking-wide text-shadow-sm text-lg text-white uppercase truncate max-w-[150px]">{user?.name || "GUEST USER"}</p>
                        </div>

                        <div>
                            {isPremium ? (
                                <button
                                    onClick={handleViewProfile}
                                    disabled={generating}
                                    className="flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-bold tracking-wide transition-all shadow-lg bg-gradient-to-r from-indigo-500 to-blue-500 hover:from-indigo-400 hover:to-blue-400 text-white shadow-indigo-500/30 border border-indigo-400/30"
                                >
                                    {generating ? <Loader2 className="w-4 h-4 animate-spin" /> : (
                                        <>
                                            <Eye className="w-4 h-4" /> VIEW E-PROFILE
                                        </>
                                    )}
                                </button>
                            ) : (
                                <Link href="/candidate" className="flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-bold tracking-wide transition-all shadow-lg bg-indigo-600 text-white hover:bg-indigo-500 border border-indigo-500/50">
                                    <Lock className="w-4 h-4" /> UNLOCK
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
