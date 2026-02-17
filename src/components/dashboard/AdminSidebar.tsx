"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Users,
    Building,
    Briefcase,
    CreditCard,
    FileText,
    Settings,
    Shield
} from "lucide-react";

const NAV_ITEMS = [
    { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    { label: "Users", href: "/admin/users", icon: Users },
    { label: "Companies", href: "/admin/companies", icon: Building },
    { label: "Jobs", href: "/admin/jobs", icon: Briefcase },
    { label: "Subscriptions", href: "/admin/subscriptions", icon: CreditCard },
    { label: "Audit Logs", href: "/admin/audit-logs", icon: FileText },
    { label: "Settings", href: "/admin/settings", icon: Settings },
];

export default function AdminSidebar() {
    const pathname = usePathname();

    return (
        <aside className="fixed left-0 top-16 bottom-0 w-64 border-r border-slate-800 bg-slate-900 text-white hidden lg:flex flex-col z-20">
            <div className="flex-1 overflow-y-auto py-6 px-4">
                <div className="mb-6 px-3 flex items-center gap-2 text-indigo-400">
                    <Shield className="h-5 w-5" />
                    <span className="text-xs font-bold uppercase tracking-wider">Admin Console</span>
                </div>
                <nav className="space-y-1">
                    {NAV_ITEMS.map((item) => {
                        const isActive = pathname === item.href;
                        const Icon = item.icon;

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 ${isActive
                                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-900/20"
                                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                                    }`}
                            >
                                <Icon className={`h-5 w-5 transition-colors ${isActive ? "text-white" : "text-slate-400 group-hover:text-white"}`} />
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>
            </div>
        </aside>
    );
};
