"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Bell, Search, Menu, LogOut, Crown } from "lucide-react";
import Link from "next/link";

export default function Header() {
    const { user, logout } = useAuth();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    return (
        <header className="fixed top-0 left-0 right-0 z-30 flex h-16 items-center justify-between border-b border-slate-200/50 bg-white/80 backdrop-blur-md px-4 dark:border-slate-800/50 dark:bg-slate-950/80 transition-all duration-300">
            <div className="flex items-center gap-4 lg:w-64">
                <button className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-lg dark:text-slate-400 dark:hover:bg-slate-800">
                    <Menu className="h-5 w-5" />
                </button>
                <Link href="/" className="flex items-center gap-2 group">
                    <img src="/logo.jpg" alt="JobsStorm" className="h-10 w-auto object-contain" />
                </Link>
            </div>

            <div className="flex flex-1 items-center justify-between gap-4 px-4 lg:px-8">
                <div className="relative max-w-md flex-1 hidden md:block group">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                    <input
                        type="text"
                        placeholder="Search jobs, companies..."
                        className="h-10 w-full rounded-full border border-slate-200 bg-slate-50/50 pl-10 pr-4 text-sm outline-none transition-all duration-200 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 dark:border-slate-700 dark:bg-slate-900/50 dark:focus:bg-slate-900 dark:text-white"
                    />
                </div>

                <div className="flex items-center gap-4">
                    {mounted && user?.subscriptionStatus === "active" && (
                        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-700 border border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-700/50">
                            <Crown className="h-3.5 w-3.5 fill-current" />
                            <span className="text-xs font-bold uppercase tracking-wide">Premium</span>
                        </div>
                    )}

                    <button className="relative rounded-full p-2 text-slate-500 hover:bg-slate-100 hover:text-indigo-600 transition-colors dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-indigo-400">
                        <Bell className="h-5 w-5" />
                        <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-slate-950 animate-pulse"></span>
                    </button>

                    {mounted && (
                        <div className="flex items-center gap-3 pl-4 border-l border-slate-200 dark:border-slate-800">
                            <div className="hidden text-right sm:block">
                                <div className="text-sm font-medium text-slate-900 dark:text-white">{user?.name || "User"}</div>
                                <div className="text-xs text-slate-500 dark:text-slate-400 capitalize">{user?.role || "Guest"}</div>
                            </div>
                            <div className="h-9 w-9 overflow-hidden rounded-full border border-slate-200 dark:border-slate-700">
                                <img
                                    src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name || "User"}&background=6366f1&color=fff`}
                                    alt="Avatar"
                                    className="h-full w-full object-cover"
                                />
                            </div>
                            <button
                                onClick={logout}
                                className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                title="Logout"
                            >
                                <LogOut className="h-5 w-5" />
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};
