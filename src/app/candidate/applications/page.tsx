"use client";

import React from "react";
import { Card } from "@/components/ui/Card";
import { Briefcase, MapPin, Clock, MoreVertical, MessageSquare, Eye } from "lucide-react";
import Link from "next/link";

export default function MyApplications() {
    const applications = [
        {
            id: 1,
            role: "Senior Frontend Developer",
            company: "TechCorp Inc.",
            location: "San Francisco, CA (Remote)",
            status: "Interviewing",
            appliedDate: "Oct 24, 2025",
            logo: "https://ui-avatars.com/api/?name=TechCorp&background=random",
            timeline: [
                { status: "Applied", date: "Oct 24", completed: true },
                { status: "Screening", date: "Oct 26", completed: true },
                { status: "Interview", date: "Oct 30", completed: true },
                { status: "Offer", date: "Pending", completed: false },
            ]
        },
        {
            id: 2,
            role: "Product Designer",
            company: "Creative Studio",
            location: "New York, NY",
            status: "Applied",
            appliedDate: "Oct 28, 2025",
            logo: "https://ui-avatars.com/api/?name=Creative+Studio&background=random",
            timeline: [
                { status: "Applied", date: "Oct 28", completed: true },
                { status: "Screening", date: "Pending", completed: false },
                { status: "Interview", date: "Pending", completed: false },
                { status: "Offer", date: "Pending", completed: false },
            ]
        },
        {
            id: 3,
            role: "Full Stack Engineer",
            company: "StartupX",
            location: "Remote",
            status: "Rejected",
            appliedDate: "Oct 15, 2025",
            logo: "https://ui-avatars.com/api/?name=StartupX&background=random",
            timeline: [
                { status: "Applied", date: "Oct 15", completed: true },
                { status: "Screening", date: "Oct 18", completed: true },
                { status: "Rejected", date: "Oct 20", completed: true, error: true },
            ]
        },
    ];

    return (
        <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">My Applications</h1>
                <p className="text-slate-500 dark:text-slate-400">Track the status of your job applications.</p>
            </div>

            <div className="space-y-6">
                {applications.map((app) => (
                    <Card key={app.id} padding="lg" className="group hover:border-indigo-200 dark:hover:border-indigo-900 transition-colors">
                        <div className="flex flex-col lg:flex-row gap-6">
                            {/* Header Info */}
                            <div className="flex-1 flex gap-4">
                                <img src={app.logo} alt={app.company} className="h-16 w-16 rounded-xl object-cover" />
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 transition-colors">
                                        {app.role}
                                    </h3>
                                    <div className="flex flex-wrap gap-y-1 gap-x-3 text-sm text-slate-500 dark:text-slate-400 mt-1">
                                        <div className="flex items-center gap-1.5">
                                            <Briefcase className="h-3.5 w-3.5" />
                                            {app.company}
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <MapPin className="h-3.5 w-3.5" />
                                            {app.location}
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <Clock className="h-3.5 w-3.5" />
                                            Applied {app.appliedDate}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Status Badge & Actions */}
                            <div className="flex items-start justify-between lg:justify-end gap-4 w-full lg:w-auto">
                                <span className={`px-3 py-1 rounded-full text-sm font-medium ${app.status === "Interviewing" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" :
                                        app.status === "Rejected" ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400" :
                                            "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                                    }`}>
                                    {app.status}
                                </span>
                                <div className="flex gap-2">
                                    <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors" title="View Details">
                                        <Eye className="h-5 w-5" />
                                    </button>
                                    <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors" title="Messages">
                                        <MessageSquare className="h-5 w-5" />
                                    </button>
                                    <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
                                        <MoreVertical className="h-5 w-5" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Timeline */}
                        <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
                            <div className="relative flex justify-between">
                                {/* Progress Bar Background */}
                                <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 dark:bg-slate-700 -translate-y-1/2 z-0"></div>

                                {app.timeline.map((step, index) => (
                                    <div key={index} className="relative z-10 flex flex-col items-center bg-white dark:bg-slate-800 px-2">
                                        <div className={`w-3 h-3 rounded-full border-2 mb-2 ${step.error ? "bg-red-500 border-red-500" :
                                                step.completed ? "bg-indigo-600 border-indigo-600" :
                                                    "bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600"
                                            }`}></div>
                                        <span className={`text-xs font-medium ${step.error ? "text-red-600 dark:text-red-400" :
                                                step.completed ? "text-indigo-600 dark:text-indigo-400" :
                                                    "text-slate-400"
                                            }`}>{step.status}</span>
                                        <span className="text-[10px] text-slate-400 mt-0.5">{step.date}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}
