"use client";

import React from "react";
import { Card } from "@/components/ui/Card";
import { FileText, Clock } from "lucide-react";

export default function AdminAuditLogsPage() {
    return (
        <div className="p-6 lg:p-8 space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Audit Logs</h1>
                <p className="text-slate-500 dark:text-slate-400">Track system activities and security events.</p>
            </div>

            <Card padding="none">
                <div className="divide-y divide-slate-200 dark:divide-slate-800">
                    {[
                        { action: "User Login", user: "admin@jobsstorm.com", ip: "192.168.1.1", time: "2 mins ago" },
                        { action: "Job Approved", user: "admin@jobsstorm.com", ip: "192.168.1.1", time: "15 mins ago" },
                        { action: "Company Registered", user: "new_company@demo.com", ip: "10.0.0.42", time: "1 hour ago" },
                        { action: "Settings Updated", user: "admin@jobsstorm.com", ip: "192.168.1.1", time: "3 hours ago" },
                    ].map((log, i) => (
                        <div key={i} className="p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-900/20 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-500">
                                    <FileText className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="font-medium text-slate-900 dark:text-white">{log.action}</p>
                                    <p className="text-xs text-slate-500">User: {log.user} • IP: {log.ip}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-slate-400">
                                <Clock className="h-3 w-3" />
                                {log.time}
                            </div>
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    );
}
