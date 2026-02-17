"use client";

import React from "react";
import { Card } from "@/components/ui/Card";
import { Search, Filter, MoreHorizontal, Edit, Trash2, Briefcase, Building, MapPin, CheckCircle, XCircle, AlertTriangle } from "lucide-react";

export default function JobManagement() {
    const jobs = [
        {
            id: 1,
            title: "Senior Frontend Developer",
            company: "TechCorp Inc.",
            location: "San Francisco, CA",
            type: "Full-time",
            status: "Active",
            posted: "2 days ago",
            reports: 0,
        },
        {
            id: 2,
            title: "Product Designer",
            company: "Creative Studio",
            location: "New York, NY",
            type: "Full-time",
            status: "Pending",
            posted: "5 hours ago",
            reports: 0,
        },
        {
            id: 3,
            title: "Marketing Manager",
            company: "GrowthHackerz",
            location: "London, UK",
            type: "Full-time",
            status: "Flagged",
            posted: "1 week ago",
            reports: 3,
        },
        {
            id: 4,
            title: "DevOps Engineer",
            company: "CloudScale",
            location: "Remote",
            type: "Contract",
            status: "Closed",
            posted: "2 weeks ago",
            reports: 0,
        },
    ];

    return (
        <div className="p-6 lg:p-8 space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Job Management</h1>
                <p className="text-slate-500 dark:text-slate-400">Review and manage all job postings.</p>
            </div>

            <Card padding="md" className="space-y-4">
                {/* Filters */}
                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search jobs by title or company..."
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 bg-slate-50 text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                        />
                    </div>
                    <div className="flex gap-4">
                        <select className="px-4 py-2 rounded-lg border border-slate-200 bg-white text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white">
                            <option>All Status</option>
                            <option>Active</option>
                            <option>Pending</option>
                            <option>Flagged</option>
                            <option>Closed</option>
                        </select>
                        <button className="px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800 transition-colors">
                            <Filter className="h-4 w-4 text-slate-500" />
                        </button>
                    </div>
                </div>

                {/* Jobs Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800">
                            <tr>
                                <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Job Details</th>
                                <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Company</th>
                                <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Status</th>
                                <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Posted</th>
                                <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                            {jobs.map((job) => (
                                <tr key={job.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/20 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="font-medium text-slate-900 dark:text-white">{job.title}</div>
                                        <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                                            <MapPin className="h-3 w-3" /> {job.location}
                                            <span className="text-slate-300">•</span>
                                            <Briefcase className="h-3 w-3" /> {job.type}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                                            <Building className="h-4 w-4 text-slate-400" />
                                            {job.company}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${job.status === "Active" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" :
                                                job.status === "Pending" ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400" :
                                                    job.status === "Flagged" ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400" :
                                                        "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400"
                                            }`}>
                                            {job.status === "Active" ? <CheckCircle className="h-3 w-3" /> :
                                                job.status === "Flagged" ? <AlertTriangle className="h-3 w-3" /> :
                                                    job.status === "Closed" ? <XCircle className="h-3 w-3" /> :
                                                        null}
                                            {job.status}
                                        </span>
                                        {job.reports > 0 && (
                                            <span className="ml-2 px-1.5 py-0.5 rounded bg-red-100 text-red-600 text-[10px] font-bold">
                                                {job.reports} Reports
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 text-slate-500 dark:text-slate-400">{job.posted}</td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg transition-colors" title="Edit">
                                                <Edit className="h-4 w-4" />
                                            </button>
                                            <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors" title="Delete">
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                            <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
                                                <MoreHorizontal className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
}
