"use client";

import React from "react";
import { Card } from "@/components/ui/Card";
import { Building, MoreVertical, Search } from "lucide-react";

export default function AdminCompaniesPage() {
    return (
        <div className="p-6 lg:p-8 space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Companies</h1>
                    <p className="text-slate-500 dark:text-slate-400">Manage registered companies.</p>
                </div>
                <div className="relative w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search companies..."
                        className="w-full pl-9 pr-4 py-2 rounded-lg border border-slate-200 bg-white text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    />
                </div>
            </div>

            <Card padding="none">
                <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800">
                        <tr>
                            <th className="px-6 py-3 font-medium text-slate-500 dark:text-slate-400">Company</th>
                            <th className="px-6 py-3 font-medium text-slate-500 dark:text-slate-400">Location</th>
                            <th className="px-6 py-3 font-medium text-slate-500 dark:text-slate-400">Jobs Posted</th>
                            <th className="px-6 py-3 font-medium text-slate-500 dark:text-slate-400">Status</th>
                            <th className="px-6 py-3 font-medium text-slate-500 dark:text-slate-400 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                        {[1, 2, 3].map((i) => (
                            <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-900/20">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center">
                                            <Building className="h-5 w-5 text-slate-400" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-slate-900 dark:text-white">TechCorp Inc.</p>
                                            <p className="text-xs text-slate-500">techcorp.com</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-slate-500 dark:text-slate-400">San Francisco, CA</td>
                                <td className="px-6 py-4 text-slate-500 dark:text-slate-400">12</td>
                                <td className="px-6 py-4">
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                                        Active
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                                        <MoreVertical className="h-4 w-4" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </Card>
        </div>
    );
}
