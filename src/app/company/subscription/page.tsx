"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Check, CreditCard, Zap, Shield, Star } from "lucide-react";

export default function CompanySubscriptionPage() {
    const [currentPlan, setCurrentPlan] = useState("Startup");
    const [billingCycle, setBillingCycle] = useState("monthly");

    const plans = [
        {
            name: "Startup",
            price: 0,
            description: "Perfect for small teams just getting started.",
            features: [
                "3 Active Job Posts",
                "Basic Candidate Search",
                "1 Team Member",
                "Standard Support"
            ],
            icon: Zap,
            color: "text-blue-500",
            bg: "bg-blue-50 dark:bg-blue-900/20",
            buttonText: "Current Plan",
            popular: false
        },
        {
            name: "Growth",
            price: 99,
            description: "Scale your hiring with advanced tools.",
            features: [
                "10 Active Job Posts",
                "Advanced Analytics",
                "5 Team Members",
                "Smart Interview Hub",
                "Priority Support"
            ],
            icon: Star,
            color: "text-amber-500",
            bg: "bg-amber-50 dark:bg-amber-900/20",
            buttonText: "Upgrade to Growth",
            popular: true
        },
        {
            name: "Enterprise",
            price: 299,
            description: "Maximum power for large organizations.",
            features: [
                "Unlimited Job Posts",
                "Full Analytics Suite",
                "Unlimited Team Members",
                "Dedicated Account Manager",
                "Custom Branding",
                "API Access"
            ],
            icon: Shield,
            color: "text-purple-500",
            bg: "bg-purple-50 dark:bg-purple-900/20",
            buttonText: "Contact Sales",
            popular: false
        }
    ];

    return (
        <div className="p-6 lg:p-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <CreditCard className="h-6 w-6 text-indigo-600" />
                        Subscription & Billing
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400">Manage your plan and billing details.</p>
                </div>

                <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
                    <button
                        onClick={() => setBillingCycle("monthly")}
                        className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${billingCycle === "monthly"
                            ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm"
                            : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
                            }`}
                    >
                        Monthly
                    </button>
                    <button
                        onClick={() => setBillingCycle("yearly")}
                        className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${billingCycle === "yearly"
                            ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm"
                            : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
                            }`}
                    >
                        Yearly <span className="text-xs text-emerald-500 font-bold ml-1">-20%</span>
                    </button>
                </div>
            </div>

            {/* Current Plan Status */}
            <Card padding="lg" className="bg-gradient-to-r from-slate-900 to-slate-800 text-white border-none">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                    <div>
                        <p className="text-slate-400 text-sm font-medium mb-1">Current Plan</p>
                        <h2 className="text-3xl font-bold mb-2">Startup Plan</h2>
                        <p className="text-slate-300 text-sm">
                            Your next billing date is <span className="font-bold text-white">January 1, 2026</span>.
                        </p>
                    </div>
                    <div className="flex gap-3">
                        <Button variant="outline" className="text-white border-white/20 hover:bg-white/10">
                            Manage Billing
                        </Button>
                    </div>
                </div>
            </Card>

            {/* Pricing Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {plans.map((plan) => (
                    <div key={plan.name} className={`relative bg-white dark:bg-slate-900 rounded-2xl border ${plan.popular ? 'border-indigo-500 shadow-xl shadow-indigo-500/10' : 'border-slate-200 dark:border-slate-800'} p-8 flex flex-col`}>
                        {plan.popular && (
                            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                                Most Popular
                            </div>
                        )}

                        <div className={`w-12 h-12 rounded-xl ${plan.bg} flex items-center justify-center mb-6`}>
                            <plan.icon className={`h-6 w-6 ${plan.color}`} />
                        </div>

                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{plan.name}</h3>
                        <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">{plan.description}</p>

                        <div className="mb-8">
                            <span className="text-4xl font-bold text-slate-900 dark:text-white">
                                ₹{billingCycle === "yearly" ? Math.floor(plan.price * 0.8) : plan.price}
                            </span>
                            <span className="text-slate-500 dark:text-slate-400">/mo</span>
                            {billingCycle === "yearly" && plan.price > 0 && (
                                <p className="text-xs text-emerald-500 font-medium mt-1">Billed ₹{Math.floor(plan.price * 0.8) * 12} yearly</p>
                            )}
                        </div>

                        <ul className="space-y-4 mb-8 flex-1">
                            {plan.features.map((feature) => (
                                <li key={feature} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
                                    <Check className="h-5 w-5 text-emerald-500 shrink-0" />
                                    {feature}
                                </li>
                            ))}
                        </ul>

                        <Button
                            variant={plan.popular ? "primary" : "outline"}
                            className="w-full"
                            disabled={currentPlan === plan.name}
                        >
                            {currentPlan === plan.name ? "Current Plan" : plan.buttonText}
                        </Button>
                    </div>
                ))}
            </div>

            {/* FAQ Section */}
            <div className="mt-12">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 text-center">Frequently Asked Questions</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card padding="md">
                        <h4 className="font-bold text-slate-900 dark:text-white mb-2">Can I change plans anytime?</h4>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.</p>
                    </Card>
                    <Card padding="md">
                        <h4 className="font-bold text-slate-900 dark:text-white mb-2">Do you offer custom enterprise plans?</h4>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Absolutely! Contact our sales team for a tailored package that meets your specific organization needs.</p>
                    </Card>
                </div>
            </div>
        </div>
    );
}
