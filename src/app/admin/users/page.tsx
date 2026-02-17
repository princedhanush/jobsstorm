"use client";

import React from "react";
import { Card } from "@/components/ui/Card";
import { Search, Filter, MoreHorizontal, Edit, Trash2, Shield, User, Briefcase, CheckCircle, XCircle } from "lucide-react";

export default function UserManagement() {
    const users = [
        {
            id: 1,
            name: "John Doe",
            email: "john.doe@example.com",
            role: "Candidate",
            status: "Active",
            joined: "Oct 24, 2025",
            avatar: "https://ui-avatars.com/api/?name=John+Doe&background=random",
        },
        {
            id: 2,
            name: "Sarah Jenkins",
            email: "sarah.j@techcorp.com",
            role: "Company",
            company: "TechCorp Inc.",
            status: "Active",
            joined: "Sep 15, 2025",
            avatar: "https://ui-avatars.com/api/?name=Sarah+Jenkins&background=random",
        },
        {
            id: 3,
            name: "Admin User",
            email: "admin@jobsstorm.com",
            role: "Admin",
            status: "Active",
            joined: "Jan 01, 2025",
            avatar: "https://ui-avatars.com/api/?name=Admin+User&background=random",
        },
        {
            id: 4,
            name: "Michael Smith",
            email: "mike.smith@example.com",
            role: "Candidate",
            status: "Suspended",
            joined: "Nov 05, 2025",
            avatar: "https://ui-avatars.com/api/?name=Michael+Smith&background=random",
        },
    ];

    return (
        <div className="p-6 lg:p-8 space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">User Management</h1>
                <p className="text-slate-500 dark:text-slate-400">Manage all users and their permissions.</p>
            </div>

            <Card padding="md" className="space-y-4">
                {/* Filters */}
                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search users by name or email..."
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 bg-slate-50 text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                        />
                    </div>
                    <div className="flex gap-4">
                        <select className="px-4 py-2 rounded-lg border border-slate-200 bg-white text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white">
                            <option>All Roles</option>
                            <option>Candidate</option>
                            <option>Company</option>
                            <option>Admin</option>
                        </select>
                        <button className="px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800 transition-colors">
                            <Filter className="h-4 w-4 text-slate-500" />
                        </button>
                    </div>
                </div>

                {/* Users Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800">
                            <tr>
                                <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">User</th>
                                <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Role</th>
                                <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Status</th>
                                <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Joined</th>
                                <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                            {users.map((user) => (
                                <tr key={user.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/20 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <img src={user.avatar} alt={user.name} className="h-10 w-10 rounded-full object-cover" />
                                            <div>
                                                <div className="font-medium text-slate-900 dark:text-white">{user.name}</div>
                                                <div className="text-xs text-slate-500">{user.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            {user.role === "Admin" ? <Shield className="h-4 w-4 text-purple-500" /> :
                                                user.role === "Company" ? <Briefcase className="h-4 w-4 text-pink-500" /> :
                                                    <User className="h-4 w-4 text-indigo-500" />}
                                            <span className="text-slate-700 dark:text-slate-300">
                                                {user.role}
                                                {user.company && <span className="text-slate-400 text-xs ml-1">({user.company})</span>}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${user.status === "Active" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" :
                                                "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                                            }`}>
                                            {user.status === "Active" ? <CheckCircle className="h-3 w-3" /> : <XCircle className="h-3 w-3" />}
                                            {user.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-slate-500 dark:text-slate-400">{user.joined}</td>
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
