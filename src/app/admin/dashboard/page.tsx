"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Users, Briefcase, Building, DollarSign, TrendingUp, AlertCircle, Activity, Shield, Check, X, Trash2, Search, CreditCard } from "lucide-react";

export default function AdminDashboard() {
    const { subscriptionRequests } = useAuth();
    const [activeTab, setActiveTab] = useState<"overview" | "users" | "jobs">("overview");

    // Mock Data
    const [users, setUsers] = useState([
        { id: 1, name: "John Doe", email: "john@example.com", role: "Candidate", status: "Active" },
        { id: 2, name: "TechCorp Inc.", email: "hr@techcorp.com", role: "Company", status: "Active" },
        { id: 3, name: "Sarah Smith", email: "sarah@example.com", role: "Candidate", status: "Banned" },
        { id: 4, name: "StartupXYZ", email: "admin@startup.xyz", role: "Company", status: "Active" },
    ]);

    const [jobs, setJobs] = useState([
        { id: 101, title: "Senior React Developer", company: "TechCorp Inc.", posted: "2 hours ago", status: "Pending" },
        { id: 102, title: "Product Designer", company: "StartupXYZ", posted: "5 hours ago", status: "Pending" },
        { id: 103, title: "Marketing Intern", company: "Growth Agency", posted: "1 day ago", status: "Approved" },
    ]);

    const stats = [
        { label: "Total Users", value: users.length.toString(), change: "+12%", icon: Users, color: "text-blue-600", bg: "bg-blue-50 dark:bg-blue-900/20" },
        { label: "Active Jobs", value: jobs.filter(j => j.status === "Approved").length.toString(), change: "+8%", icon: Briefcase, color: "text-indigo-600", bg: "bg-indigo-50 dark:bg-indigo-900/20" },
        { label: "Companies", value: users.filter(u => u.role === "Company").length.toString(), change: "+5%", icon: Building, color: "text-pink-600", bg: "bg-pink-50 dark:bg-pink-900/20" },
        { label: "Revenue", value: "$124k", change: "+15%", icon: DollarSign, color: "text-emerald-600", bg: "bg-emerald-50 dark:bg-emerald-900/20" },
    ];

    const toggleUserStatus = (id: number) => {
        setUsers(users.map(user =>
            user.id === id ? { ...user, status: user.status === "Active" ? "Banned" : "Active" } : user
        ));
    };

    const deleteUser = (id: number) => {
        if (confirm("Are you sure you want to delete this user?")) {
            setUsers(users.filter(user => user.id !== id));
        }
    };

    const handleJobAction = (id: number, action: "Approved" | "Rejected") => {
        setJobs(jobs.map(job =>
            job.id === id ? { ...job, status: action } : job
        ));
    };

    return (
        <div className="p-6 lg:p-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Admin Dashboard</h1>
                    <p className="text-slate-500 dark:text-slate-400">System overview and platform management.</p>
                </div>
                <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
                    {["overview", "users", "jobs"].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab as any)}
                            className={`px-4 py-2 text-sm font-medium rounded-md capitalize transition-all ${activeTab === tab
                                ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm"
                                : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            {/* Stats Grid - Always Visible */}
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
                                <div className="flex items-end gap-2">
                                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</h3>
                                    <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 mb-1">{stat.change}</span>
                                </div>
                            </div>
                        </Card>
                    );
                })}
            </div>

            {activeTab === "overview" && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                        <Card padding="lg" className="h-full">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="font-semibold text-slate-900 dark:text-white">Revenue Overview</h3>
                                <select className="text-sm border-none bg-transparent text-slate-600 dark:text-slate-300 font-medium focus:ring-0 cursor-pointer">
                                    <option>Last 30 Days</option>
                                    <option>Last 6 Months</option>
                                    <option>This Year</option>
                                </select>
                            </div>
                            <div className="h-64 flex items-center justify-center bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-dashed border-slate-200 dark:border-slate-800">
                                <div className="text-center text-slate-400">
                                    <Activity className="h-8 w-8 mx-auto mb-2 opacity-50" />
                                    <p>Chart Visualization Placeholder</p>
                                </div>
                            </div>
                        </Card>
                    </div>
                    <div className="space-y-8">
                        {/* Pending Subscriptions Widget */}
                        <Card padding="lg">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-semibold text-slate-900 dark:text-white">Pending Requests</h3>
                                <Link href="/admin/subscriptions" className="text-xs text-indigo-600 hover:text-indigo-700 font-medium">View All</Link>
                            </div>
                            <div className="space-y-4">
                                {subscriptionRequests.filter(r => r.status === 'pending').slice(0, 3).length === 0 ? (
                                    <p className="text-sm text-slate-500 text-center py-4">No pending requests</p>
                                ) : (
                                    subscriptionRequests.filter(r => r.status === 'pending').slice(0, 3).map((req) => (
                                        <div key={req.id} className="flex items-start gap-3 p-3 rounded-lg bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/20">
                                            <div className="p-2 rounded-full bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400 shrink-0">
                                                <CreditCard className="h-4 w-4" />
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <p className="text-sm font-medium text-slate-900 dark:text-white truncate">{req.userName}</p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{req.plan === '6m' ? '6 Months' : '1 Year'} Plan</p>
                                            </div>
                                            <div className="text-xs text-slate-400 whitespace-nowrap">
                                                {new Date(req.date).toLocaleDateString()}
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </Card>

                        <Card padding="lg">
                            <h3 className="font-semibold text-slate-900 dark:text-white mb-6">Recent Activity</h3>
                            <div className="space-y-6">
                                {[
                                    { user: "TechCorp", action: "Posted Job", time: "10m ago", icon: Briefcase, color: "text-indigo-600", bg: "bg-indigo-100" },
                                    { user: "John Doe", action: "Registered", time: "25m ago", icon: Users, color: "text-blue-600", bg: "bg-blue-100" },
                                    { user: "System", action: "Backup Done", time: "1h ago", icon: Shield, color: "text-emerald-600", bg: "bg-emerald-100" },
                                ].map((item, i) => {
                                    const Icon = item.icon;
                                    return (
                                        <div key={i} className="flex gap-4">
                                            <div className={`p-2 rounded-full h-fit ${item.bg} dark:bg-opacity-20`}>
                                                <Icon className={`h-4 w-4 ${item.color}`} />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-slate-900 dark:text-white">
                                                    {item.user} <span className="font-normal text-slate-500 dark:text-slate-400">{item.action}</span>
                                                </p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{item.time}</p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </Card>
                    </div>
                </div>
            )}

            {activeTab === "users" && (
                <Card padding="none" className="overflow-hidden">
                    <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
                        <h3 className="font-semibold text-slate-900 dark:text-white">User Management</h3>
                        <div className="relative">
                            <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input type="text" placeholder="Search users..." className="pl-9 pr-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                        </div>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs text-slate-500 uppercase bg-slate-50 dark:bg-slate-900/50">
                                <tr>
                                    <th className="px-6 py-3">User</th>
                                    <th className="px-6 py-3">Role</th>
                                    <th className="px-6 py-3">Status</th>
                                    <th className="px-6 py-3 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((user) => (
                                    <tr key={user.id} className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900/20">
                                        <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">
                                            <div>{user.name}</div>
                                            <div className="text-xs text-slate-500 font-normal">{user.email}</div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${user.role === "Company" ? "bg-pink-100 text-pink-700 dark:bg-pink-900/20 dark:text-pink-400" : "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-400"
                                                }`}>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${user.status === "Active" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400" : "bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400"
                                                }`}>
                                                {user.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right space-x-2">
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                onClick={() => toggleUserStatus(user.id)}
                                                className={user.status === "Active" ? "text-amber-600 hover:text-amber-700" : "text-emerald-600 hover:text-emerald-700"}
                                            >
                                                {user.status === "Active" ? "Ban" : "Activate"}
                                            </Button>
                                            <Button size="sm" variant="ghost" onClick={() => deleteUser(user.id)} className="text-red-500 hover:text-red-600 hover:bg-red-50">
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>
            )}

            {activeTab === "jobs" && (
                <Card padding="none" className="overflow-hidden">
                    <div className="p-4 border-b border-slate-200 dark:border-slate-800">
                        <h3 className="font-semibold text-slate-900 dark:text-white">Job Approvals</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs text-slate-500 uppercase bg-slate-50 dark:bg-slate-900/50">
                                <tr>
                                    <th className="px-6 py-3">Job Title</th>
                                    <th className="px-6 py-3">Company</th>
                                    <th className="px-6 py-3">Posted</th>
                                    <th className="px-6 py-3">Status</th>
                                    <th className="px-6 py-3 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {jobs.map((job) => (
                                    <tr key={job.id} className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900/20">
                                        <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{job.title}</td>
                                        <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{job.company}</td>
                                        <td className="px-6 py-4 text-slate-500">{job.posted}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${job.status === "Approved" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400" :
                                                job.status === "Rejected" ? "bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400" :
                                                    "bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400"
                                                }`}>
                                                {job.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right space-x-2">
                                            {job.status === "Pending" && (
                                                <>
                                                    <Button size="sm" onClick={() => handleJobAction(job.id, "Approved")} className="bg-emerald-600 hover:bg-emerald-700 text-white">
                                                        <Check className="h-4 w-4" />
                                                    </Button>
                                                    <Button size="sm" variant="outline" onClick={() => handleJobAction(job.id, "Rejected")} className="text-red-600 hover:bg-red-50 border-red-200">
                                                        <X className="h-4 w-4" />
                                                    </Button>
                                                </>
                                            )}
                                            {job.status !== "Pending" && (
                                                <span className="text-xs text-slate-400 italic">No actions</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>
            )}
        </div>
    );
}
