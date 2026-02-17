"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Briefcase, MapPin, Users, MoreHorizontal, Edit, Eye, Trash2, Search, Filter } from "lucide-react";
import Link from "next/link";

export default function ManageJobs() {
    const jobs = [
        {
            id: 1,
            title: "Senior Frontend Developer",
            location: "San Francisco, CA",
            type: "Full-time",
            applicants: 45,
            status: "Active",
            posted: "2 days ago",
        },
        {
            id: 2,
            title: "Product Designer",
            location: "New York, NY",
            type: "Full-time",
            applicants: 28,
            status: "Active",
            posted: "5 days ago",
        },
        {
            id: 3,
            title: "Marketing Manager",
            location: "London, UK",
            type: "Full-time",
            applicants: 12,
            status: "Draft",
            posted: "1 week ago",
        },
        {
            id: 4,
            title: "DevOps Engineer",
            location: "Remote",
            type: "Contract",
            applicants: 8,
            status: "Closed",
            posted: "2 weeks ago",
        },
    ];

    return (
        <div className="p-6 lg:p-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Manage Jobs</h1>
                    <p className="text-slate-500 dark:text-slate-400">View and manage your job listings.</p>
                </div>
                <Link href="/company/jobs/new" className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-lg shadow-indigo-500/20 text-center">
                    Post New Job
                </Link>
            </div>

            <Card padding="md" className="space-y-4">
                {/* Filters */}
                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search jobs..."
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 bg-slate-50 text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                        />
                    </div>
                    <div className="flex gap-4">
                        <select className="px-4 py-2 rounded-lg border border-slate-200 bg-white text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white">
                            <option>All Status</option>
                            <option>Active</option>
                            <option>Draft</option>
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
                                <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Job Title</th>
                                <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Applicants</th>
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
                                        <div className="flex items-center gap-2">
                                            <Users className="h-4 w-4 text-slate-400" />
                                            <span className="font-medium text-slate-900 dark:text-white">{job.applicants}</span>
                                            <span className="text-xs text-slate-500">candidates</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${job.status === "Active" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" :
                                                job.status === "Draft" ? "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400" :
                                                    "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                                            }`}>
                                            {job.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-slate-500 dark:text-slate-400">{job.posted}</td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg transition-colors" title="View">
                                                <Eye className="h-4 w-4" />
                                            </button>
                                            <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors" title="Edit">
                                                <Edit className="h-4 w-4" />
                                            </button>
                                            <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors" title="Delete">
                                                <Trash2 className="h-4 w-4" />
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
