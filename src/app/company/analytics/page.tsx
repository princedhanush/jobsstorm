"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/Card";
import { TrendingUp, Users, Clock, CheckCircle, ArrowUp, ArrowDown, Calendar, Filter } from "lucide-react";

export default function AnalyticsPage() {
    const [dateRange, setDateRange] = useState("30d");

    // Mock Data based on date range
    const metrics = {
        "7d": {
            timeToHire: "18 days",
            timeToHireChange: "-2 days",
            acceptanceRate: "92%",
            acceptanceRateChange: "+5%",
            activePipeline: "14",
            activePipelineChange: "+3",
            totalHires: "2",
            totalHiresChange: "+1"
        },
        "30d": {
            timeToHire: "21 days",
            timeToHireChange: "-5 days",
            acceptanceRate: "88%",
            acceptanceRateChange: "+2%",
            activePipeline: "45",
            activePipelineChange: "+12",
            totalHires: "8",
            totalHiresChange: "+3"
        },
        "90d": {
            timeToHire: "24 days",
            timeToHireChange: "-1 day",
            acceptanceRate: "85%",
            acceptanceRateChange: "+1%",
            activePipeline: "120",
            activePipelineChange: "+25",
            totalHires: "22",
            totalHiresChange: "+8"
        }
    };

    const currentMetrics = metrics[dateRange as keyof typeof metrics];

    return (
        <div className="p-6 lg:p-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <TrendingUp className="h-6 w-6 text-emerald-600" />
                        Advanced Analytics
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400">Deep dive into your hiring performance and ROI.</p>
                </div>
                <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
                    {["7d", "30d", "90d"].map((range) => (
                        <button
                            key={range}
                            onClick={() => setDateRange(range)}
                            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${dateRange === range
                                    ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm"
                                    : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
                                }`}
                        >
                            Last {range}
                        </button>
                    ))}
                </div>
            </div>

            {/* Key Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <MetricCard
                    label="Avg. Time to Hire"
                    value={currentMetrics.timeToHire}
                    change={currentMetrics.timeToHireChange}
                    trend="up" // Good (lower is better, but for UI green is up)
                    icon={Clock}
                    color="text-blue-600"
                    bg="bg-blue-50 dark:bg-blue-900/20"
                />
                <MetricCard
                    label="Offer Acceptance"
                    value={currentMetrics.acceptanceRate}
                    change={currentMetrics.acceptanceRateChange}
                    trend="up"
                    icon={CheckCircle}
                    color="text-emerald-600"
                    bg="bg-emerald-50 dark:bg-emerald-900/20"
                />
                <MetricCard
                    label="Active Pipeline"
                    value={currentMetrics.activePipeline}
                    change={currentMetrics.activePipelineChange}
                    trend="up"
                    icon={Users}
                    color="text-indigo-600"
                    bg="bg-indigo-50 dark:bg-indigo-900/20"
                />
                <MetricCard
                    label="Total Hires"
                    value={currentMetrics.totalHires}
                    change={currentMetrics.totalHiresChange}
                    trend="up"
                    icon={TrendingUp}
                    color="text-purple-600"
                    bg="bg-purple-50 dark:bg-purple-900/20"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Pipeline Velocity Chart */}
                <Card padding="lg">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-bold text-slate-900 dark:text-white">Pipeline Velocity</h3>
                        <button className="text-slate-400 hover:text-slate-600">
                            <Filter className="h-4 w-4" />
                        </button>
                    </div>
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-600 dark:text-slate-300">Screening</span>
                                <span className="font-medium text-slate-900 dark:text-white">4.2 days</span>
                            </div>
                            <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                <div className="h-full bg-indigo-500 rounded-full" style={{ width: "20%" }}></div>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-600 dark:text-slate-300">Technical Interview</span>
                                <span className="font-medium text-slate-900 dark:text-white">5.8 days</span>
                            </div>
                            <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                <div className="h-full bg-purple-500 rounded-full" style={{ width: "35%" }}></div>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-600 dark:text-slate-300">Culture Fit</span>
                                <span className="font-medium text-slate-900 dark:text-white">3.1 days</span>
                            </div>
                            <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                <div className="h-full bg-pink-500 rounded-full" style={{ width: "15%" }}></div>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-600 dark:text-slate-300">Offer Stage</span>
                                <span className="font-medium text-slate-900 dark:text-white">2.5 days</span>
                            </div>
                            <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                <div className="h-full bg-emerald-500 rounded-full" style={{ width: "12%" }}></div>
                            </div>
                        </div>
                    </div>
                    <p className="text-xs text-slate-500 mt-6 text-center">Average days spent in each stage per candidate.</p>
                </Card>

                {/* Source Effectiveness */}
                <Card padding="lg">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-bold text-slate-900 dark:text-white">Source Effectiveness</h3>
                        <button className="text-slate-400 hover:text-slate-600">
                            <Calendar className="h-4 w-4" />
                        </button>
                    </div>
                    <div className="flex flex-col gap-4">
                        {[
                            { source: "LinkedIn", hires: 12, rate: "45%", color: "bg-blue-500" },
                            { source: "Referrals", hires: 8, rate: "30%", color: "bg-emerald-500" },
                            { source: "Direct Apply", hires: 4, rate: "15%", color: "bg-indigo-500" },
                            { source: "Agencies", hires: 2, rate: "10%", color: "bg-amber-500" },
                        ].map((item) => (
                            <div key={item.source} className="flex items-center gap-4">
                                <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                                <div className="flex-1">
                                    <div className="flex justify-between mb-1">
                                        <span className="text-sm font-medium text-slate-900 dark:text-white">{item.source}</span>
                                        <span className="text-sm text-slate-500">{item.hires} hires</span>
                                    </div>
                                    <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                        <div className={`h-full ${item.color} rounded-full`} style={{ width: item.rate }}></div>
                                    </div>
                                </div>
                                <span className="text-sm font-bold text-slate-700 dark:text-slate-300 w-10 text-right">{item.rate}</span>
                            </div>
                        ))}
                    </div>
                    <div className="mt-8 p-4 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-100 dark:border-slate-800">
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1">Insight</h4>
                        <p className="text-xs text-slate-600 dark:text-slate-400">
                            Referrals have the highest conversion rate (1 hire per 5 applicants), while LinkedIn provides the most volume.
                        </p>
                    </div>
                </Card>
            </div>
        </div>
    );
}

function MetricCard({ label, value, change, trend, icon: Icon, color, bg }: any) {
    return (
        <Card padding="md" className="flex items-start justify-between hover:shadow-lg transition-shadow">
            <div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">{label}</p>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{value}</h3>
                <div className={`flex items-center gap-1 text-xs font-medium ${trend === "up" ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"
                    }`}>
                    {trend === "up" ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
                    {change}
                    <span className="text-slate-400 font-normal ml-1">vs last period</span>
                </div>
            </div>
            <div className={`p-3 rounded-xl ${bg}`}>
                <Icon className={`h-5 w-5 ${color}`} />
            </div>
        </Card>
    );
}
