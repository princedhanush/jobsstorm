"use client";

import React from "react";
import CompanySidebar from "@/components/dashboard/CompanySidebar";
import Header from "@/components/dashboard/Header";

export default function CompanyLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-slate-50 dark:bg-slate-900">
            <CompanySidebar />
            <div className="flex-1 flex flex-col min-w-0 transition-all duration-300 ease-in-out lg:ml-64">
                <Header />
                <main className="flex-1 overflow-y-auto pt-20 lg:pt-24 pb-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
