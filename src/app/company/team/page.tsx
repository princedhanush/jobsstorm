"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Users, UserPlus, Mail, Shield, Trash2, MoreHorizontal, CheckCircle, X } from "lucide-react";

export default function TeamPage() {
    const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);

    // Mock Data
    const [team, setTeam] = useState([
        {
            id: 1,
            name: "Alex Johnson",
            email: "alex@company.com",
            role: "Admin",
            status: "Active",
            avatar: "https://ui-avatars.com/api/?name=Alex+Johnson&background=random"
        },
        {
            id: 2,
            name: "Sarah Smith",
            email: "sarah@company.com",
            role: "Recruiter",
            status: "Active",
            avatar: "https://ui-avatars.com/api/?name=Sarah+Smith&background=random"
        },
        {
            id: 3,
            name: "Mike Brown",
            email: "mike@company.com",
            role: "Interviewer",
            status: "Pending",
            avatar: "https://ui-avatars.com/api/?name=Mike+Brown&background=random"
        }
    ]);

    const handleInvite = (e: React.FormEvent) => {
        e.preventDefault();
        const form = e.target as HTMLFormElement;
        const formData = new FormData(form);

        const newMember = {
            id: team.length + 1,
            name: formData.get("name") as string,
            email: formData.get("email") as string,
            role: formData.get("role") as string,
            status: "Pending",
            avatar: `https://ui-avatars.com/api/?name=${formData.get("name")}&background=random`
        };

        setTeam([...team, newMember]);
        setIsInviteModalOpen(false);
    };

    const handleDelete = (id: number) => {
        if (confirm("Are you sure you want to remove this team member?")) {
            setTeam(team.filter(member => member.id !== id));
        }
    };

    return (
        <div className="p-6 lg:p-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <Users className="h-6 w-6 text-indigo-600" />
                        Team Management
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400">Manage your hiring team and permissions.</p>
                </div>
                <Button onClick={() => setIsInviteModalOpen(true)} className="flex items-center gap-2">
                    <UserPlus className="h-4 w-4" />
                    Invite Member
                </Button>
            </div>

            <Card padding="none" className="overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800">
                            <tr>
                                <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Member</th>
                                <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Role</th>
                                <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Status</th>
                                <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                            {team.map((member) => (
                                <tr key={member.id} className="group hover:bg-slate-50 dark:hover:bg-slate-900/20 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <img src={member.avatar} alt={member.name} className="h-10 w-10 rounded-full" />
                                            <div>
                                                <div className="font-medium text-slate-900 dark:text-white">{member.name}</div>
                                                <div className="text-xs text-slate-500 flex items-center gap-1">
                                                    <Mail className="h-3 w-3" /> {member.email}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <Shield className={`h-4 w-4 ${member.role === "Admin" ? "text-purple-500" :
                                                    member.role === "Recruiter" ? "text-indigo-500" : "text-slate-400"
                                                }`} />
                                            <span className="text-slate-700 dark:text-slate-300">{member.role}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${member.status === "Active"
                                                ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
                                                : "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
                                            }`}>
                                            {member.status === "Active" ? <CheckCircle className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                                            {member.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-lg transition-colors">
                                                <MoreHorizontal className="h-4 w-4" />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(member.id)}
                                                className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                                            >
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

            {/* Invite Modal */}
            {isInviteModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Invite Team Member</h3>
                            <button onClick={() => setIsInviteModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                        <form onSubmit={handleInvite} className="p-6 space-y-4">
                            <Input name="name" label="Full Name" placeholder="e.g. Jane Doe" required />
                            <Input name="email" type="email" label="Email Address" placeholder="e.g. jane@company.com" required />
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Role</label>
                                <select name="role" className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white">
                                    <option>Recruiter</option>
                                    <option>Interviewer</option>
                                    <option>Admin</option>
                                </select>
                                <p className="text-xs text-slate-500 mt-1">Admins have full access. Interviewers can only view assigned candidates.</p>
                            </div>
                            <div className="pt-4 flex justify-end gap-3">
                                <Button type="button" variant="ghost" onClick={() => setIsInviteModalOpen(false)}>Cancel</Button>
                                <Button type="submit">Send Invitation</Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

function Clock({ className }: { className?: string }) {
    return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
        </svg>
    );
}
