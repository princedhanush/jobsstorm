"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { MapPin, Briefcase, DollarSign, Clock, Globe, Share2, Bookmark, CheckCircle, ArrowLeft, Crown } from "lucide-react";
import Link from "next/link";
import { useJobs } from "@/context/JobContext";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { SubscriptionGateModal } from "@/components/modals/SubscriptionGateModal";

export default function JobDetails({ params }: { params: { id: string } }) {
    const router = useRouter();
    const { getJob, applyToJob, hasApplied, saveJob, isJobSaved, checkAccess } = useJobs();
    const { user } = useAuth();
    const [isApplying, setIsApplying] = useState(false);
    const [isGateOpen, setIsGateOpen] = useState(false);

    // Unwrap params if needed (Next.js 15+ sometimes requires it, but for now assuming direct access works as per previous file)
    // Actually safe to access params.id directly in this setup
    const job = getJob(params.id);
    const applied = hasApplied(params.id);
    const saved = isJobSaved(params.id);

    if (!job) {
        return (
            <div className="p-8 text-center min-h-[60vh] flex flex-col items-center justify-center">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Job not found</h2>
                <p className="text-slate-500 mt-2">The job you are looking for does not exist or has been removed.</p>
                <Link href="/candidate/dashboard" className="text-indigo-600 hover:underline mt-4 inline-block">
                    Return to Dashboard
                </Link>
            </div>
        );
    }

    const handleApply = async () => {
        if (!user) {
            router.push("/login?type=candidate");
            return;
        }

        // 1. Check Access
        const access = checkAccess(job.id);
        if (!access.allowed) {
            setIsGateOpen(true);
            return;
        }

        setIsApplying(true);
        // Simulate network request
        await new Promise(resolve => setTimeout(resolve, 1000));
        applyToJob(job.id);
        setIsApplying(false);
    };

    return (
        <div className="p-6 lg:p-8 max-w-6xl mx-auto">
            <SubscriptionGateModal
                isOpen={isGateOpen}
                onClose={() => setIsGateOpen(false)}
            />

            <Link href="/candidate/jobs" className="inline-flex items-center text-sm text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white mb-6 transition-colors">
                <ArrowLeft className="h-4 w-4 mr-1" /> Back to Jobs
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Header */}
                    <div className="flex items-start gap-6">
                        <div className="h-24 w-24 shrink-0 rounded-2xl bg-white p-2 border border-slate-100 shadow-sm flex items-center justify-center overflow-hidden">
                            {job.logo ? <img src={job.logo} alt={job.company} className="w-full h-full object-cover" /> : <span className="text-4xl text-slate-300 font-bold">{job.company.charAt(0)}</span>}
                        </div>
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{job.title}</h1>
                                {job.region && job.region !== 'India' && (
                                    <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 text-xs font-bold flex items-center gap-1 border border-amber-200">
                                        <Crown size={12} className="text-amber-600" /> Premium Region
                                    </span>
                                )}
                            </div>

                            <div className="flex flex-wrap gap-4 text-sm text-slate-500 dark:text-slate-400">
                                <div className="flex items-center gap-1.5">
                                    <Briefcase className="h-4 w-4" />
                                    {job.company}
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <MapPin className="h-4 w-4" />
                                    {job.location} ({job.region || 'India'})
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <Clock className="h-4 w-4" />
                                    {job.postedAt}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Job Description */}
                    <Card padding="lg" className="prose dark:prose-invert max-w-none">
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">About the Role</h3>
                        <p className="text-slate-600 dark:text-slate-300 mb-6 whitespace-pre-line leading-relaxed">{job.description}</p>

                        {job.requirements && job.requirements.length > 0 && (
                            <>
                                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Requirements</h3>
                                <ul className="list-disc pl-5 space-y-2 mb-6 text-slate-600 dark:text-slate-300">
                                    {job.requirements.map((req, i) => (
                                        <li key={i}>{req}</li>
                                    ))}
                                </ul>
                            </>
                        )}

                        {job.benefits && job.benefits.length > 0 && (
                            <>
                                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Benefits</h3>
                                <ul className="list-disc pl-5 space-y-2 mb-6 text-slate-600 dark:text-slate-300">
                                    {job.benefits.map((benefit, i) => (
                                        <li key={i}>{benefit}</li>
                                    ))}
                                </ul>
                            </>
                        )}
                    </Card>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    <Card padding="lg" className="sticky top-24">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="font-semibold text-slate-900 dark:text-white">Job Overview</h3>
                            <div className="flex gap-2">
                                <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-full transition-colors">
                                    <Share2 className="h-5 w-5" />
                                </button>
                                <button
                                    onClick={() => saveJob(job.id)}
                                    className={`p-2 rounded-full transition-colors ${saved
                                        ? "text-pink-500 bg-pink-50 dark:bg-pink-900/20"
                                        : "text-slate-400 hover:text-pink-500 hover:bg-pink-50 dark:hover:bg-pink-900/20"}`}
                                >
                                    <Bookmark className={`h-5 w-5 ${saved ? "fill-current" : ""}`} />
                                </button>
                            </div>
                        </div>

                        <div className="space-y-4 mb-8">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg text-indigo-600 dark:text-indigo-400">
                                    <DollarSign className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">Salary</p>
                                    <p className="font-semibold text-slate-900 dark:text-white">{job.salary}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg text-purple-600 dark:text-purple-400">
                                    <Briefcase className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">Job Type</p>
                                    <p className="font-semibold text-slate-900 dark:text-white">{job.type}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-blue-600 dark:text-blue-400">
                                    <Globe className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">Region</p>
                                    <p className="font-semibold text-slate-900 dark:text-white">{job.region || 'India'}</p>
                                </div>
                            </div>
                        </div>

                        {applied ? (
                            <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white cursor-default" size="lg">
                                <CheckCircle className="h-5 w-5 mr-2" /> Applied
                            </Button>
                        ) : (
                            <Button
                                className="w-full"
                                size="lg"
                                onClick={handleApply}
                                isLoading={isApplying}
                                variant={job.region && job.region !== 'India' ? 'primary' : 'primary'}
                            >
                                {job.region && job.region !== 'India' ? (
                                    <span className="flex items-center gap-2">
                                        Apply Now {isGateOpen ? <Crown size={16} /> : null}
                                    </span>
                                ) : "Apply Now"}
                            </Button>
                        )}
                    </Card>

                    <Card padding="md">
                        <h3 className="font-semibold text-slate-900 dark:text-white mb-4">About the Company</h3>
                        <div className="flex items-center gap-3 mb-4">
                            {job.logo ? <img src={job.logo} alt={job.company} className="h-12 w-12 rounded-lg object-cover bg-white" /> : <div className="h-12 w-12 rounded-lg bg-indigo-100 flex items-center justify-center font-bold text-indigo-600">{job.company.charAt(0)}</div>}
                            <div>
                                <p className="font-medium text-slate-900 dark:text-white">{job.company}</p>
                                <p className="text-xs text-slate-500">Internet & Technology</p>
                            </div>
                        </div>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
                            We are a leading company dedicated to building innovative solutions.
                        </p>
                        <Link href="#" className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400">
                            View Company Profile →
                        </Link>
                    </Card>
                </div>
            </div>
        </div>
    );
}
