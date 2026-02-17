"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    User,
    Briefcase,
    CreditCard,
    FileText,
    Settings,
    HelpCircle,
    Award
} from "lucide-react";

const NAV_ITEMS = [
    { label: "Overview", href: "/candidate/dashboard", icon: LayoutDashboard },
    { label: "Edit Profile", href: "/candidate/profile", icon: User },
    { label: "Applications", href: "/candidate/applications", icon: Briefcase },
    { label: "Resume Matcher", href: "/candidate/tools/resume-matcher", icon: FileText },
    { label: "Skill Badges", href: "/candidate/assessments", icon: Award },
    { label: "Subscription", href: "/candidate/subscription", icon: CreditCard },
    { label: "Documents", href: "/candidate/documents", icon: FileText },
    { label: "Settings", href: "/candidate/settings", icon: Settings },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="fixed left-0 top-16 bottom-0 w-64 border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950 hidden lg:flex flex-col z-20">
            <div className="flex-1 overflow-y-auto py-6 px-4">
                <div className="mb-6 px-3">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Menu</p>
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
                                    ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400 shadow-sm"
                                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                                    }`}
                            >
                                <Icon className={`h-5 w-5 transition-colors ${isActive ? "text-indigo-600 dark:text-indigo-400" : "text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300"}`} />
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>
            </div>

            <div className="p-4 border-t border-slate-200 dark:border-slate-800">
                <Link
                    href="/candidate/help"
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white transition-colors"
                >
                    <HelpCircle className="h-5 w-5 text-slate-400" />
                    Help & Support
                </Link>
            </div>
        </aside>
    );
};
