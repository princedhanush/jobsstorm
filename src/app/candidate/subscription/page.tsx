"use client";

import React from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Check, CreditCard, Clock, Shield, Zap } from "lucide-react";

export default function SubscriptionPage() {
    const currentPlan = "Free";

    const plans = [
        {
            name: "Free",
            price: "₹0",
            period: "/month",
            description: "Perfect for getting started",
            features: [
                "Apply to 5 jobs per day",
                "Basic profile visibility",
                "Standard support",
                "Job alerts",
            ],
            current: true,
            color: "slate",
        },
        {
            name: "Pro",
            price: "₹1,500",
            period: "/month",
            description: "For serious job seekers",
            features: [
                "Unlimited job applications",
                "Featured profile badge",
                "Priority support",
                "See who viewed your profile",
                "Resume review credits",
            ],
            current: false,
            popular: true,
            color: "indigo",
        },
        {
            name: "Ultimate",
            price: "₹4,000",
            period: "/month",
            description: "Maximum visibility & support",
            features: [
                "Everything in Pro",
                "Direct messaging with recruiters",
                "Dedicated career coach",
                "Salary insights",
                "Interview preparation",
            ],
            current: false,
            color: "purple",
        },
    ];

    const billingHistory = [
        {
            id: "INV-001",
            date: "Oct 25, 2025",
            amount: "₹0.00",
            status: "Paid",
            plan: "Free Tier",
        },
    ];

    return (
        <div className="p-6 lg:p-8 space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Subscription & Billing</h1>
                <p className="text-slate-500 dark:text-slate-400">Manage your plan and billing details.</p>
            </div>

            {/* Current Plan Status */}
            <Card padding="lg" className="bg-gradient-to-br from-indigo-500 to-violet-600 text-white border-none relative overflow-hidden">
                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-xs font-medium backdrop-blur-sm border border-white/10">
                                Current Plan
                            </span>
                            <span className="px-2.5 py-0.5 rounded-full bg-black/20 text-xs font-mono text-indigo-100 backdrop-blur-sm border border-white/10">
                                ID: SUB-8839-2025
                            </span>
                        </div>
                        <h2 className="text-3xl font-bold mb-2">Free Plan</h2>
                        <p className="text-indigo-100 max-w-md">
                            You are currently on the Free plan. Upgrade to Pro to unlock unlimited applications and premium features.
                        </p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3">
                        <button className="px-6 py-2.5 bg-white text-indigo-600 font-semibold rounded-lg hover:bg-indigo-50 transition-colors shadow-lg shadow-black/10">
                            Upgrade Now
                        </button>
                        <button className="px-6 py-2.5 bg-indigo-700/50 text-white font-medium rounded-lg hover:bg-indigo-700/70 transition-colors backdrop-blur-sm">
                            Manage Billing
                        </button>
                    </div>
                </div>

                {/* Decorative background elements */}
                <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-indigo-900/20 rounded-full blur-2xl"></div>
            </Card>

            {/* Usage & Quota Tracker */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card padding="md" className="md:col-span-3">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                        <Zap className="h-5 w-5 text-amber-500" />
                        Plan Usage
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                        {/* Applications Quota */}
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-600 dark:text-slate-300 font-medium">Monthly Applications</span>
                                <span className="text-slate-900 dark:text-white font-bold">12 / 50</span>
                            </div>
                            <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                <div className="h-full bg-indigo-500 rounded-full" style={{ width: "24%" }}></div>
                            </div>
                            <p className="text-xs text-slate-500">Resets in 14 days</p>
                        </div>

                        {/* Profile Views */}
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-600 dark:text-slate-300 font-medium">Profile Views</span>
                                <span className="text-slate-900 dark:text-white font-bold">45 / 100</span>
                            </div>
                            <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                <div className="h-full bg-emerald-500 rounded-full" style={{ width: "45%" }}></div>
                            </div>
                            <p className="text-xs text-slate-500">Good visibility!</p>
                        </div>

                        {/* Resume Reviews */}
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-600 dark:text-slate-300 font-medium">Resume Reviews</span>
                                <span className="text-slate-900 dark:text-white font-bold">1 / 3</span>
                            </div>
                            <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                <div className="h-full bg-purple-500 rounded-full" style={{ width: "33%" }}></div>
                            </div>
                            <p className="text-xs text-slate-500">2 credits remaining</p>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Pricing Plans */}
            <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Available Plans</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {plans.map((plan) => (
                        <Card
                            key={plan.name}
                            padding="none"
                            className={`relative flex flex-col h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${plan.popular ? "border-indigo-500 ring-1 ring-indigo-500 shadow-lg shadow-indigo-500/10" : ""
                                }`}
                        >
                            {plan.popular && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-1 bg-indigo-600 text-white text-xs font-bold rounded-full shadow-sm">
                                    MOST POPULAR
                                </div>
                            )}

                            <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                                <h4 className="text-lg font-bold text-slate-900 dark:text-white">{plan.name}</h4>
                                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{plan.description}</p>
                                <div className="mt-4 flex items-baseline">
                                    <span className="text-3xl font-bold text-slate-900 dark:text-white">{plan.price}</span>
                                    <span className="text-slate-500 dark:text-slate-400 ml-1">{plan.period}</span>
                                </div>
                            </div>

                            <div className="p-6 flex-1 flex flex-col">
                                <ul className="space-y-3 mb-6 flex-1">
                                    {plan.features.map((feature, i) => (
                                        <li key={i} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
                                            <Check className={`h-5 w-5 shrink-0 ${plan.name === "Pro" ? "text-indigo-500" :
                                                plan.name === "Ultimate" ? "text-purple-500" : "text-slate-400"
                                                }`} />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <Button
                                    variant={plan.current ? "outline" : plan.popular ? "primary" : "secondary"}
                                    className="w-full"
                                    disabled={plan.current}
                                >
                                    {plan.current ? "Current Plan" : "Upgrade"}
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>

            {/* Billing History */}
            <Card padding="md">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <Clock className="h-5 w-5 text-slate-400" />
                        Billing History
                    </h3>
                    <Button variant="ghost" size="sm">Download All</Button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800">
                            <tr>
                                <th className="px-4 py-3 font-medium text-slate-500 dark:text-slate-400">Invoice</th>
                                <th className="px-4 py-3 font-medium text-slate-500 dark:text-slate-400">Date</th>
                                <th className="px-4 py-3 font-medium text-slate-500 dark:text-slate-400">Amount</th>
                                <th className="px-4 py-3 font-medium text-slate-500 dark:text-slate-400">Plan</th>
                                <th className="px-4 py-3 font-medium text-slate-500 dark:text-slate-400">Status</th>
                                <th className="px-4 py-3 font-medium text-slate-500 dark:text-slate-400 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                            {billingHistory.map((item) => (
                                <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/20 transition-colors">
                                    <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">{item.id}</td>
                                    <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{item.date}</td>
                                    <td className="px-4 py-3 text-slate-900 dark:text-white">{item.amount}</td>
                                    <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{item.plan}</td>
                                    <td className="px-4 py-3">
                                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                                            {item.status}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-right">
                                        <button className="text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 font-medium text-xs">
                                            Download
                                        </button>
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
