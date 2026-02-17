"use client";

import React, { useState, useEffect } from "react";
import { X, Zap, Check, Star, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function SubscriptionPopup() {
    const [isOpen, setIsOpen] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Show popup after 3.5 seconds
        const timer = setTimeout(() => {
            setIsOpen(true);
            // Small delay for animation to kick in
            setTimeout(() => setIsVisible(true), 50);
        }, 3500);

        return () => clearTimeout(timer);
    }, []);

    const handleClose = () => {
        setIsVisible(false);
        setTimeout(() => setIsOpen(false), 300);
    };

    if (!isOpen) return null;

    return (
        <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ${isVisible ? "bg-black/40 backdrop-blur-sm opacity-100" : "bg-black/0 backdrop-blur-none opacity-0 pointer-events-none"}`}>
            <div className={`relative w-full max-w-lg transform transition-all duration-500 ${isVisible ? "scale-100 translate-y-0 opacity-100" : "scale-95 translate-y-8 opacity-0"}`}>

                {/* Creative Background Effects */}
                <div className="absolute -top-20 -left-20 w-64 h-64 bg-indigo-500/30 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-pink-500/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>

                <div className="relative bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden border border-white/20 dark:border-slate-700">
                    {/* Close Button */}
                    <button
                        onClick={handleClose}
                        className="absolute top-4 right-4 p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors z-20"
                    >
                        <X className="h-5 w-5" />
                    </button>

                    {/* Content */}
                    <div className="flex flex-col">
                        {/* Header Section with Gradient */}
                        <div className="bg-gradient-to-br from-indigo-600 to-violet-700 p-8 text-white text-center relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                            <div className="relative z-10">
                                <div className="inline-flex items-center justify-center p-3 bg-white/20 backdrop-blur-md rounded-full mb-4 shadow-lg ring-1 ring-white/30">
                                    <Zap className="h-6 w-6 text-yellow-300 fill-yellow-300" />
                                </div>
                                <h2 className="text-2xl font-bold mb-2">Unlock Your Potential</h2>
                                <p className="text-indigo-100 text-sm">Get 50% off your first month of Premium!</p>
                            </div>
                        </div>

                        {/* Body */}
                        <div className="p-8">
                            <div className="space-y-4 mb-8">
                                <div className="flex items-center gap-3">
                                    <div className="p-1 rounded-full bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400">
                                        <Check className="h-4 w-4" />
                                    </div>
                                    <span className="text-slate-700 dark:text-slate-300 font-medium">Unlimited Job Applications</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="p-1 rounded-full bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400">
                                        <Check className="h-4 w-4" />
                                    </div>
                                    <span className="text-slate-700 dark:text-slate-300 font-medium">Priority Application Status</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="p-1 rounded-full bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400">
                                        <Check className="h-4 w-4" />
                                    </div>
                                    <span className="text-slate-700 dark:text-slate-300 font-medium">AI Resume Analysis</span>
                                </div>
                            </div>

                            <div className="flex flex-col gap-3">
                                <Link
                                    href="/candidate/subscription"
                                    className="group w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
                                >
                                    <span>Get Started Now</span>
                                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                </Link>
                                <button
                                    onClick={handleClose}
                                    className="w-full py-3 text-sm font-medium text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
                                >
                                    Maybe later
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
