"use client";

import React from "react";
import { useAuth, SubscriptionRequest } from "@/context/AuthContext";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { CheckCircle, XCircle, Clock, Search, Filter } from "lucide-react";

export default function SubscriptionRequestsPage() {
    const { subscriptionRequests, approveSubscription, rejectSubscription } = useAuth();

    // Filter only pending requests for the main view, or show all with a filter
    // For now, let's show all but sort by pending first
    const sortedRequests = [...subscriptionRequests].sort((a, b) => {
        if (a.status === "pending" && b.status !== "pending") return -1;
        if (a.status !== "pending" && b.status === "pending") return 1;
        return new Date(b.date).getTime() - new Date(a.date).getTime();
    });

    const getStatusColor = (status: SubscriptionRequest["status"]) => {
        switch (status) {
            case "approved": return "text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 dark:text-emerald-400";
            case "rejected": return "text-red-600 bg-red-50 dark:bg-red-900/20 dark:text-red-400";
            default: return "text-amber-600 bg-amber-50 dark:bg-amber-900/20 dark:text-amber-400";
        }
    };

    return (
        <div className="p-8 max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Subscription Requests</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Manage candidate premium access requests.</p>
                </div>
                <div className="flex gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search requests..."
                            className="pl-9 pr-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>
                    <Button variant="outline" size="sm" className="gap-2">
                        <Filter className="h-4 w-4" /> Filter
                    </Button>
                </div>
            </div>

            <Card className="overflow-hidden border-slate-200 dark:border-slate-800">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 dark:bg-slate-900 text-slate-500 dark:text-slate-400 font-medium border-b border-slate-200 dark:border-slate-800">
                            <tr>
                                <th className="px-6 py-4">Candidate</th>
                                <th className="px-6 py-4">Plan Requested</th>
                                <th className="px-6 py-4">Date</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                            {sortedRequests.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center text-slate-500 dark:text-slate-400">
                                        No subscription requests found.
                                    </td>
                                </tr>
                            ) : (
                                sortedRequests.map((req) => (
                                    <tr key={req.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div>
                                                <div className="font-medium text-slate-900 dark:text-white">{req.userName}</div>
                                                <div className="text-slate-500 dark:text-slate-400 text-xs">{req.userEmail}</div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="font-medium text-slate-900 dark:text-white">
                                                {req.plan === "6m" ? "6 Months" : "1 Year"}
                                            </span>
                                            <div className="text-xs text-slate-500">
                                                {req.plan === "6m" ? "₹15,000 + GST" : "₹30,000 + GST"}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-slate-500 dark:text-slate-400">
                                            {new Date(req.date).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(req.status)}`}>
                                                {req.status === "pending" && <Clock className="h-3 w-3 mr-1" />}
                                                {req.status === "approved" && <CheckCircle className="h-3 w-3 mr-1" />}
                                                {req.status === "rejected" && <XCircle className="h-3 w-3 mr-1" />}
                                                {req.status.charAt(0).toUpperCase() + req.status.slice(1)}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            {req.status === "pending" && (
                                                <div className="flex items-center justify-end gap-2">
                                                    <Button
                                                        size="sm"
                                                        className="bg-emerald-600 hover:bg-emerald-700 text-white h-8 px-3"
                                                        onClick={() => approveSubscription(req.id)}
                                                    >
                                                        Approve
                                                    </Button>
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        className="text-red-600 border-red-200 hover:bg-red-50 dark:border-red-900/30 dark:hover:bg-red-900/20 h-8 px-3"
                                                        onClick={() => rejectSubscription(req.id)}
                                                    >
                                                        Reject
                                                    </Button>
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
}
