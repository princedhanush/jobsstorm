"use client";

import { Calendar, Clock, GraduationCap, Wallet, MapPin, Briefcase, Globe, Users } from "lucide-react";
import { Job } from "@/lib/mockData";

interface JobSidebarProps {
    job: Job;
}

export default function JobSidebar({ job }: JobSidebarProps) {
    // Helper to format salary if needed, or just use raw string
    // Helper for random date or using postedAt
    const expireDate = new Date();
    expireDate.setDate(expireDate.getDate() + 30); // Mock expiration

    return (
        <div className="space-y-8">
            {/* Job Overview */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Job Overview</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-1">
                        <Calendar className="text-indigo-600 dark:text-indigo-400 mb-1" size={20} />
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">JOB POSTED:</span>
                        <span className="text-sm font-semibold text-slate-900 dark:text-white">{job.postedAt}</span>
                    </div>

                    <div className="flex flex-col gap-1">
                        <Clock className="text-indigo-600 dark:text-indigo-400 mb-1" size={20} />
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">JOB EXPIRE IN:</span>
                        <span className="text-sm font-semibold text-slate-900 dark:text-white">{expireDate.toLocaleDateString()}</span>
                    </div>

                    <div className="flex flex-col gap-1">
                        <GraduationCap className="text-indigo-600 dark:text-indigo-400 mb-1" size={20} />
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">EDUCATION:</span>
                        <span className="text-sm font-semibold text-slate-900 dark:text-white">Degree</span>
                    </div>

                    <div className="flex flex-col gap-1">
                        <Wallet className="text-indigo-600 dark:text-indigo-400 mb-1" size={20} />
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">SALARY:</span>
                        <span className="text-sm font-semibold text-slate-900 dark:text-white">{job.salary}</span>
                    </div>

                    <div className="flex flex-col gap-1">
                        <MapPin className="text-indigo-600 dark:text-indigo-400 mb-1" size={20} />
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">LOCATION:</span>
                        <span className="text-sm font-semibold text-slate-900 dark:text-white">{job.location}</span>
                    </div>

                    <div className="flex flex-col gap-1">
                        <Briefcase className="text-indigo-600 dark:text-indigo-400 mb-1" size={20} />
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">JOB TYPE:</span>
                        <span className="text-sm font-semibold text-slate-900 dark:text-white">{job.type}</span>
                    </div>
                </div>

                <div className="mt-6 flex flex-col gap-1">
                    <Briefcase className="text-indigo-600 dark:text-indigo-400 mb-1" size={20} />
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">EXPERIENCE:</span>
                    <span className="text-sm font-semibold text-slate-900 dark:text-white">{job.tags.find(t => t.includes("Level")) || "Mid Level"}</span>
                </div>
            </div>

            {/* Company Info */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
                <div className="flex items-center gap-4 mb-6">
                    {/* Simplified Avatar logic for now */}
                    <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center text-white text-xl font-bold overflow-hidden">
                        {job.logo ? <img src={job.logo} alt={job.company} className="w-full h-full object-cover" /> : job.company.charAt(0)}
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">{job.company}</h3>
                        <span className="text-xs text-slate-500">View Profile</span>
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-500">Founded in:</span>
                        <span className="font-semibold text-slate-900 dark:text-white">2010</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-500">Organization type:</span>
                        <span className="font-semibold text-slate-900 dark:text-white">Private Company</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-500">Company size:</span>
                        <span className="font-semibold text-slate-900 dark:text-white">100-500 Employees</span>
                    </div>

                    <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-500">Website:</span>
                        <span className="font-semibold text-slate-900 dark:text-white hover:underline cursor-pointer">Visit Website</span>
                    </div>
                </div>

                <div className="mt-6 flex gap-3 justify-center">
                    <button className="h-8 w-8 rounded bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all"><Globe size={14} /></button>
                    <button className="h-8 w-8 rounded bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all"><Users size={14} /></button>
                    <button className="h-8 w-8 rounded bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all"><Briefcase size={14} /></button>
                </div>
            </div>
        </div>
    );
}
