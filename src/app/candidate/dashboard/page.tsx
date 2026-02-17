"use client";

import React from "react";
import { Card } from "@/components/ui/Card";
import { Briefcase, Eye, Bookmark, TrendingUp, Clock, MapPin, Building, Lock } from "lucide-react";
import Link from "next/link";
import { LuxurySubscriptionCard } from "@/components/eprofile/LuxurySubscriptionCard";
import { useAuth } from "@/context/AuthContext";
import { useJobs } from "@/context/JobContext";

export default function CandidateDashboard() {
    const { user } = useAuth();
    const { jobs, applications, savedJobs, saveJob, isJobSaved } = useJobs();
    const isPremium = user?.subscriptionStatus === 'active';

    const myApplications = applications.filter(app => app.userId === user?.id);
    const mySavedJobs = jobs.filter(job => savedJobs.includes(job.id));

    // Get jobs the user hasn't applied to yet for recommendations
    const recommendedJobs = jobs
        .filter(job => !myApplications.some(app => app.jobId === job.id))
        .slice(0, 3);

    const stats = [
        { label: "Jobs Applied", value: myApplications.length.toString(), icon: Briefcase, color: "text-white", bg: "bg-gradient-to-br from-blue-500 to-blue-600 shadow-blue-500/20" },
        { label: "Profile Views", value: "48", icon: Eye, color: "text-white", bg: "bg-gradient-to-br from-indigo-500 to-indigo-600 shadow-indigo-500/20" },
        { label: "Saved Jobs", value: savedJobs.length.toString(), icon: Bookmark, color: "text-white", bg: "bg-gradient-to-br from-pink-500 to-pink-600 shadow-pink-500/20" },
        { label: "Interview Requests", value: myApplications.filter(a => a.status === 'Interview').length.toString(), icon: TrendingUp, color: "text-white", bg: "bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-emerald-500/20" },
    ];

    return (
        <div className="p-6 lg:p-8 space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Dashboard Overview</h1>
                <p className="text-slate-500 dark:text-slate-400">Welcome back! Here's what's happening with your job search.</p>
            </div>

            {/* Subscription & e-Profile Generator */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                <div className="lg:col-span-2">
                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {stats.map((stat) => {
                            const Icon = stat.icon;
                            return (
                                <Card key={stat.label} padding="lg" className="relative overflow-hidden group hover:shadow-xl transition-all duration-300 border-none ring-1 ring-slate-200 dark:ring-slate-800">
                                    <div className="flex items-start justify-between relative z-10">
                                        <div>
                                            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">{stat.label}</p>
                                            <h3 className="text-3xl font-bold text-slate-900 dark:text-white">{stat.value}</h3>
                                        </div>
                                        <div className={`p-3 rounded-xl ${stat.bg} shadow-lg transform group-hover:scale-110 transition-transform duration-300`}>
                                            <Icon className={`h-6 w-6 ${stat.color}`} />
                                        </div>
                                    </div>
                                    <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 rounded-full opacity-50 blur-2xl group-hover:opacity-100 transition-opacity"></div>
                                </Card>
                            );
                        })}
                    </div>
                </div>

                <div className="lg:col-span-1">
                    <LuxurySubscriptionCard />
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Applications */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Recent Applications</h2>
                        <Link href="/candidate/applications" className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400">
                            View All
                        </Link>
                    </div>
                    <div className="space-y-4">
                        {myApplications.length === 0 ? (
                            <Card padding="lg" className="text-center py-12">
                                <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Briefcase className="h-8 w-8 text-slate-400" />
                                </div>
                                <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">No applications yet</h3>
                                <p className="text-slate-500 dark:text-slate-400 mb-6">Start applying to jobs to track your progress here.</p>
                                <Link href="/candidate/jobs" className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-colors">
                                    Browse Jobs
                                </Link>
                            </Card>
                        ) : (
                            myApplications.slice(0, 3).map((app) => {
                                const job = jobs.find(j => j.id === app.jobId);
                                if (!job) return null;
                                return (
                                    <Card key={app.id} padding="md" className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 group hover:border-indigo-200 dark:hover:border-indigo-900 transition-colors">
                                        <div className="flex items-start gap-4">
                                            <img src={job.logo} alt={job.company} className="h-12 w-12 rounded-lg object-cover bg-white" />
                                            <div>
                                                <h3 className="font-semibold text-slate-900 dark:text-white group-hover:text-indigo-600 transition-colors">{job.title}</h3>
                                                <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mt-1">
                                                    <Building className="h-3.5 w-3.5" />
                                                    <span>{job.company}</span>
                                                    <span className="text-slate-300 dark:text-slate-700">•</span>
                                                    <MapPin className="h-3.5 w-3.5" />
                                                    <span>{job.location}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto">
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${app.status === "Interview" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" :
                                                app.status === "Rejected" ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400" :
                                                    "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                                                }`}>
                                                {app.status}
                                            </span>
                                            <span className="text-xs text-slate-400 flex items-center gap-1">
                                                <Clock className="h-3 w-3" /> {new Date(app.date).toLocaleDateString()}
                                            </span>
                                        </div>
                                    </Card>
                                );
                            })
                        )}
                    </div>
                </div>

                {/* Recommended Jobs - LOCKED FOR FREE USERS */}
                <div className="space-y-6 relative">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Recommended for You</h2>
                        {!isPremium && <Lock className="h-4 w-4 text-slate-400" />}
                    </div>

                    <div className={`space-y-4 ${!isPremium ? "blur-sm pointer-events-none select-none opacity-50" : ""}`}>
                        {recommendedJobs.map((job) => (
                            <Link href={`/candidate/jobs/${job.id}`} key={job.id}>
                                <Card padding="md" className="hover:border-indigo-200 dark:hover:border-indigo-900 transition-colors cursor-pointer group h-full">
                                    <div className="flex items-start justify-between mb-3">
                                        <img src={job.logo} alt={job.company} className="h-10 w-10 rounded-lg object-cover bg-white" />
                                        <button
                                            onClick={(e) => {
                                                e.preventDefault();
                                                saveJob(job.id);
                                            }}
                                            className={`text-slate-400 hover:text-pink-500 transition-colors ${isJobSaved(job.id) ? "text-pink-500 fill-current" : ""}`}
                                        >
                                            <Bookmark className={`h-5 w-5 ${isJobSaved(job.id) ? "fill-current" : ""}`} />
                                        </button>
                                    </div>
                                    <h3 className="font-semibold text-slate-900 dark:text-white mb-1 group-hover:text-indigo-600 transition-colors line-clamp-1">{job.title}</h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">{job.company}</p>
                                    <div className="flex flex-wrap gap-2">
                                        <span className="px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-600 dark:text-slate-300">
                                            {job.location}
                                        </span>
                                        <span className="px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-600 dark:text-slate-300">
                                            {job.type}
                                        </span>
                                        <span className="px-2 py-1 rounded-md bg-green-50 dark:bg-green-900/20 text-xs font-medium text-green-700 dark:text-green-400">
                                            {job.salary}
                                        </span>
                                    </div>
                                </Card>
                            </Link>
                        ))}
                        <Link href="/candidate/jobs" className="block w-full py-2 text-center text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 border border-dashed border-indigo-200 dark:border-indigo-800 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors">
                            View More Jobs
                        </Link>
                    </div>

                    {/* Lock Overlay */}
                    {!isPremium && (
                        <div className="absolute inset-0 top-10 flex flex-col items-center justify-center z-10">
                            <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 text-center max-w-xs">
                                <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Lock className="h-6 w-6" />
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Premium Feature</h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
                                    Upgrade to Premium to view personalized job recommendations and salary insights.
                                </p>
                                <Link href="/candidate/subscription" className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors">
                                    Upgrade Now
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
