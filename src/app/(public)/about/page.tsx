"use client";

import React from "react";
import { Users, Target, Shield, Globe } from "lucide-react";

export default function AboutPage() {
    return (
        <div className="bg-white dark:bg-slate-950">
            {/* Hero */}
            <div className="relative py-20 lg:py-32 overflow-hidden">
                <div className="container mx-auto px-4 text-center relative z-10">
                    <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6">
                        We're building the future of <span className="text-gradient">hiring</span>
                    </h1>
                    <p className="text-lg lg:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                        JobsStorm is on a mission to connect the world's best talent with the most innovative companies, making the hiring process seamless, transparent, and efficient.
                    </p>
                </div>
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-100 via-transparent to-transparent dark:from-indigo-900/20 opacity-50"></div>
            </div>

            {/* Mission */}
            <div className="py-20 bg-slate-50 dark:bg-slate-900/50">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <div className="text-center space-y-4">
                            <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/30 rounded-2xl flex items-center justify-center mx-auto text-indigo-600 dark:text-indigo-400">
                                <Target className="h-8 w-8" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Our Mission</h3>
                            <p className="text-slate-600 dark:text-slate-400">
                                To empower individuals to find meaningful work and help companies build world-class teams.
                            </p>
                        </div>
                        <div className="text-center space-y-4">
                            <div className="w-16 h-16 bg-pink-100 dark:bg-pink-900/30 rounded-2xl flex items-center justify-center mx-auto text-pink-600 dark:text-pink-400">
                                <Shield className="h-8 w-8" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Trust & Safety</h3>
                            <p className="text-slate-600 dark:text-slate-400">
                                We prioritize the security and privacy of our users, ensuring a safe environment for everyone.
                            </p>
                        </div>
                        <div className="text-center space-y-4">
                            <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 rounded-2xl flex items-center justify-center mx-auto text-emerald-600 dark:text-emerald-400">
                                <Globe className="h-8 w-8" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Global Reach</h3>
                            <p className="text-slate-600 dark:text-slate-400">
                                Connecting talent across borders, enabling remote work and global opportunities.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Team */}
            <div className="py-20">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center text-slate-900 dark:text-white mb-16">Meet the Team</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="text-center group">
                                <div className="relative mb-4 inline-block">
                                    <div className="h-40 w-40 rounded-full overflow-hidden border-4 border-slate-100 dark:border-slate-800 group-hover:border-indigo-500 transition-colors">
                                        <img src={`https://ui-avatars.com/api/?name=Team+Member+${i}&background=random`} alt="Team Member" className="h-full w-full object-cover" />
                                    </div>
                                </div>
                                <h4 className="text-lg font-bold text-slate-900 dark:text-white">Team Member {i}</h4>
                                <p className="text-slate-500 dark:text-slate-400">Co-Founder & CTO</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
