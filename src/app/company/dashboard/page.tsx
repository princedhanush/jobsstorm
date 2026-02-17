"use client";

import React from "react";
import { Card } from "@/components/ui/Card";
import { Users, Briefcase, MessageSquare, TrendingUp, Clock, MoreHorizontal, CheckCircle, XCircle } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useJobs } from "@/context/JobContext";

export default function CompanyDashboard() {
    const { user } = useAuth();
    const { jobs, applications } = useJobs();

    // Filter jobs for this company
    // In a real app, we'd use ID. For demo, we might match by name if ID isn't set on mock user
    const companyJobs = jobs.filter(job => job.companyId === user?.id || job.company === user?.name);

    // Get applications for these jobs
    const companyApplications = applications.filter(app =>
        companyJobs.some(job => job.id === app.jobId)
    );

    // Calculate stats
    const activeJobsCount = companyJobs.filter(j => j.status === 'Active').length;
    const totalApplicantsCount = companyApplications.length;
    const hiredCount = companyApplications.filter(a => a.status === 'Offer' || a.status === 'Hired').length; // Assuming 'Hired' status exists or mapped from Offer

    const stats = [
        { label: "Active Jobs", value: activeJobsCount.toString(), icon: Briefcase, color: "text-blue-600", bg: "bg-blue-50 dark:bg-blue-900/20" },
        { label: "Total Applicants", value: totalApplicantsCount.toString(), icon: Users, color: "text-indigo-600", bg: "bg-indigo-50 dark:bg-indigo-900/20" },
        { label: "Unread Messages", value: "0", icon: MessageSquare, color: "text-pink-600", bg: "bg-pink-50 dark:bg-pink-900/20" },
        { label: "Hired This Month", value: hiredCount.toString(), icon: TrendingUp, color: "text-emerald-600", bg: "bg-emerald-50 dark:bg-emerald-900/20" },
    ];

    return (
        <div className="p-6 lg:p-8 space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                        Welcome back, {user?.name || "Recruiter"}
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400">Overview of your hiring pipeline and active jobs.</p>
                </div>
                <Link href="/company/jobs/new" className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-lg shadow-indigo-500/20">
                    Post New Job
                </Link>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <Card key={stat.label} padding="md" className="flex items-center gap-4 hover:shadow-lg transition-shadow">
                            <div className={`p-3 rounded-xl ${stat.bg}`}>
                                <Icon className={`h-6 w-6 ${stat.color}`} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{stat.label}</p>
                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</h3>
                            </div>
                        </Card>
                    );
                })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Applicants */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Recent Applicants</h2>
                        <Link href="/company/candidates" className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400">
                            View All
                        </Link>
                    </div>
                    <Card padding="none" className="overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800">
                                    <tr>
                                        <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Candidate</th>
                                        <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Applied For</th>
                                        <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Date</th>
                                        <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Status</th>
                                        <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                                    {companyApplications.length === 0 ? (
                                        <tr>
                                            <td colSpan={5} className="px-6 py-8 text-center text-slate-500 dark:text-slate-400">
                                                No applicants yet. Post a job to get started!
                                            </td>
                                        </tr>
                                    ) : (
                                        companyApplications.slice(0, 5).map((app) => {
                                            const job = jobs.find(j => j.id === app.jobId);
                                            // Mock candidate name/avatar since we don't have a full user DB in context yet
                                            // In a real app, we'd fetch user details by app.userId
                                            const candidateName = "Candidate " + app.userId.substr(0, 4);
                                            const candidateAvatar = `https://ui-avatars.com/api/?name=${candidateName}&background=random`;

                                            return (
                                                <tr key={app.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/20 transition-colors">
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-3">
                                                            <img src={candidateAvatar} alt={candidateName} className="h-10 w-10 rounded-full object-cover" />
                                                            <div>
                                                                <div className="font-medium text-slate-900 dark:text-white">{candidateName}</div>
                                                                <div className="text-xs text-slate-500">View Profile</div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 text-slate-600 dark:text-slate-300">{job?.title || "Unknown Job"}</td>
                                                    <td className="px-6 py-4 text-slate-500 dark:text-slate-400">{new Date(app.date).toLocaleDateString()}</td>
                                                    <td className="px-6 py-4">
                                                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${app.status === "Applied" ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" :
                                                            app.status === "Screening" ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400" :
                                                                app.status === "Interview" ? "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400" :
                                                                    "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                                                            }`}>
                                                            {app.status}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 text-right">
                                                        <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                                                            <MoreHorizontal className="h-5 w-5" />
                                                        </button>
                                                    </td>
                                                </tr>
                                            );
                                        })
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </Card>
                </div>

                {/* Quick Actions */}
                <div className="space-y-6">
                    <Card padding="md">
                        <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Quick Actions</h3>
                        <div className="space-y-3">
                            <Link href="/company/jobs/new" className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group">
                                <div className="p-2 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-100 dark:group-hover:bg-indigo-900/40 transition-colors">
                                    <Briefcase className="h-5 w-5" />
                                </div>
                                <div>
                                    <div className="font-medium text-slate-900 dark:text-white">Post a Job</div>
                                    <div className="text-xs text-slate-500">Create a new job listing</div>
                                </div>
                            </Link>
                            <Link href="/company/candidates" className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group">
                                <div className="p-2 bg-pink-50 dark:bg-pink-900/20 rounded-lg text-pink-600 dark:text-pink-400 group-hover:bg-pink-100 dark:group-hover:bg-pink-900/40 transition-colors">
                                    <Users className="h-5 w-5" />
                                </div>
                                <div>
                                    <div className="font-medium text-slate-900 dark:text-white">Search Candidates</div>
                                    <div className="text-xs text-slate-500">Find talent directly</div>
                                </div>
                            </Link>
                            <Link href="/company/analytics" className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group">
                                <div className="p-2 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-100 dark:group-hover:bg-emerald-900/40 transition-colors">
                                    <TrendingUp className="h-5 w-5" />
                                </div>
                                <div>
                                    <div className="font-medium text-slate-900 dark:text-white">View Analytics</div>
                                    <div className="text-xs text-slate-500">Check performance stats</div>
                                </div>
                            </Link>
                        </div>
                    </Card>

                    <Card padding="md" className="bg-gradient-to-br from-indigo-600 to-violet-600 text-white border-none">
                        <h3 className="font-bold text-lg mb-2">Upgrade to Premium</h3>
                        <p className="text-indigo-100 text-sm mb-4">Unlock advanced features like AI candidate matching and unlimited job posts.</p>
                        <Link href="/company/subscription">
                            <button className="w-full py-2 bg-white text-indigo-600 font-semibold rounded-lg hover:bg-indigo-50 transition-colors">
                                Upgrade Plan
                            </button>
                        </Link>
                    </Card>
                </div>
            </div>
        </div>
    );
}
