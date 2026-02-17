"use client";

import React from "react";
import { Check, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import Link from "next/link";

export default function PricingPage() {
    return (
        <div className="bg-white dark:bg-slate-900 min-h-screen pb-20">
            {/* Header Section */}
            <div className="relative pt-20 pb-12 text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">
                        Pricing & Plans
                    </h1>
                    <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                        With lots of unique blocks, you can easily build a page without coding. Build your next consultancy website within few minutes.
                    </p>
                </div>
            </div>

            {/* Pricing Cards */}
            <div className="container mx-auto px-4 max-w-6xl mb-32">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Starter Plan */}
                    <Card padding="lg" className="border border-slate-200 dark:border-slate-800 hover:shadow-xl transition-shadow bg-white dark:bg-slate-800 flex flex-col h-full">
                        <div className="mb-8">
                            <span className="text-indigo-600 font-bold tracking-wider text-sm uppercase">STARTER</span>
                            <div className="flex items-baseline mt-4 mb-2 whitespace-nowrap overflow-hidden">
                                <span className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white">₹15,000 + GST</span>
                                <span className="text-slate-500 ml-2">/ 6 month</span>
                            </div>
                            <p className="text-sm text-slate-500">billed One time</p>
                        </div>

                        <ul className="space-y-4 mb-8 flex-grow">
                            <li className="flex items-start gap-3">
                                <Check className="h-5 w-5 text-green-500 shrink-0" />
                                <span className="text-slate-600 dark:text-slate-300">Valid for 6 months</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Check className="h-5 w-5 text-green-500 shrink-0" />
                                <span className="text-slate-600 dark:text-slate-300">3–4 interviews can be scheduled</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Check className="h-5 w-5 text-green-500 shrink-0" />
                                <span className="text-slate-600 dark:text-slate-300">Upload CV, Passport, Education, PCC</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Check className="h-5 w-5 text-green-500 shrink-0" />
                                <span className="text-slate-600 dark:text-slate-300">Standard e-Profile generation</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Check className="h-5 w-5 text-green-500 shrink-0" />
                                <span className="text-slate-600 dark:text-slate-300">Priority job recommendations</span>
                            </li>
                        </ul>

                        <div className="mt-auto">
                            <button className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2">
                                Subscribe Now <ArrowRight className="h-4 w-4" />
                            </button>
                        </div>
                    </Card>

                    {/* Premium Plan */}
                    <Card padding="lg" className="border border-slate-200 dark:border-slate-800 hover:shadow-xl transition-shadow bg-white dark:bg-slate-800 relative overflow-hidden flex flex-col h-full">
                        <div className="mb-8">
                            <span className="text-indigo-600 font-bold tracking-wider text-sm uppercase">PREMIUM</span>
                            <div className="flex items-baseline mt-4 mb-2 whitespace-nowrap overflow-hidden">
                                <span className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white">₹30,000 + GST</span>
                                <span className="text-slate-500 ml-2">/ Year</span>
                            </div>
                            <p className="text-sm text-slate-500">billed One time</p>
                        </div>

                        <ul className="space-y-4 mb-8 flex-grow">
                            <li className="flex items-start gap-3">
                                <Check className="h-5 w-5 text-green-500 shrink-0" />
                                <span className="text-slate-600 dark:text-slate-300">Valid for 1 year</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Check className="h-5 w-5 text-green-500 shrink-0" />
                                <span className="text-slate-600 dark:text-slate-300">8–10 interviews can be scheduled</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Check className="h-5 w-5 text-green-500 shrink-0" />
                                <span className="text-slate-600 dark:text-slate-300">Advanced document verification</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Check className="h-5 w-5 text-green-500 shrink-0" />
                                <span className="text-slate-600 dark:text-slate-300">Premium verified e-Profile</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Check className="h-5 w-5 text-green-500 shrink-0" />
                                <span className="text-slate-600 dark:text-slate-300">Highest profile visibility & support</span>
                            </li>
                        </ul>

                        <div className="mt-auto">
                            <button className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2">
                                Subscribe Now <ArrowRight className="h-4 w-4" />
                            </button>
                        </div>
                    </Card>

                    {/* Special Plan */}
                    <Card padding="lg" className="border border-slate-200 dark:border-slate-800 hover:shadow-xl transition-shadow bg-white dark:bg-slate-800 flex flex-col h-full">
                        <div className="mb-8">
                            <span className="text-indigo-600 font-bold tracking-wider text-sm uppercase">SPECIAL PLAN</span>
                            <div className="flex items-baseline mt-4 mb-2 whitespace-nowrap overflow-hidden">
                                <span className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white">Custom Price</span>
                                <span className="text-slate-500 ml-2">/ month</span>
                            </div>
                            <p className="text-sm text-slate-500">billed monthly</p>
                        </div>

                        <ul className="space-y-4 mb-8 flex-grow">
                            <li className="flex items-start gap-3">
                                <Check className="h-5 w-5 text-green-500 shrink-0" />
                                <span className="text-slate-600 dark:text-slate-300">Validity: Choose your duration</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Check className="h-5 w-5 text-green-500 shrink-0" />
                                <span className="text-slate-600 dark:text-slate-300">Custom interview count</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Check className="h-5 w-5 text-green-500 shrink-0" />
                                <span className="text-slate-600 dark:text-slate-300">Tailored document verification level</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Check className="h-5 w-5 text-green-500 shrink-0" />
                                <span className="text-slate-600 dark:text-slate-300">Personalized e-Profile features</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Check className="h-5 w-5 text-green-500 shrink-0" />
                                <span className="text-slate-600 dark:text-slate-300">Dedicated account support</span>
                            </li>
                        </ul>

                        <div className="mt-auto">
                            <button className="w-full py-3 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded-lg font-medium transition-colors flex items-center justify-center gap-2">
                                Request Us <ArrowRight className="h-4 w-4" />
                            </button>
                            <p className="text-xs text-center text-slate-400 mt-3">No credit card required</p>
                        </div>
                    </Card>
                </div>
            </div>

            {/* Support/FAQ Section */}
            <div className="container mx-auto px-4 max-w-5xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Item 1 */}
                    <div className="flex gap-4">
                        <div className="h-8 w-8 rounded-full bg-green-400 flex items-center justify-center text-white font-bold shrink-0">?</div>
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">How does the matching algorithm work?</h3>
                            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                                Our advanced AI analyzes your job requirements and matches them with candidate profiles based on skills, experience, and preferences to ensure the best fit.
                            </p>
                            <Link href="#" className="inline-flex items-center text-indigo-600 font-medium text-sm mt-3 hover:underline">
                                Click to learn more <ArrowRight className="h-3 w-3 ml-1" />
                            </Link>
                        </div>
                    </div>

                    {/* Item 2 */}
                    <div className="flex gap-4">
                        <div className="h-8 w-8 rounded-full bg-green-400 flex items-center justify-center text-white font-bold shrink-0">?</div>
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Can I integrate with my ATS?</h3>
                            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                                Yes! we verify widely used ATS platforms. You can easily sync candidate data and managing hiring workflows directly from your existing system.
                            </p>
                        </div>
                    </div>

                    {/* Item 3 */}
                    <div className="flex gap-4">
                        <div className="h-8 w-8 rounded-full bg-green-400 flex items-center justify-center text-white font-bold shrink-0">?</div>
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">What happens after my subscription ends?</h3>
                            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                                Your active job postings will remain visible until their expiry date. You'll need to renew your subscription to access premium features like the resume database and candidate contacts.
                            </p>
                        </div>
                    </div>

                    {/* Item 4 */}
                    <div className="flex gap-4">
                        <div className="h-8 w-8 rounded-full bg-green-400 flex items-center justify-center text-white font-bold shrink-0">?</div>
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Do you offer candidate screening?</h3>
                            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                                Yes, our Recruitment Services plan includes initial candidate screening and interviewing support to save you time and ensure quality hires.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="text-center mt-16 text-slate-500 text-sm">
                    Haven't got your answer? <Link href="/contact" className="text-indigo-600 hover:underline">Contact our support now</Link>
                </div>
            </div>
        </div>
    );
}
