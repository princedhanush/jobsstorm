"use client";

import React, { useState } from "react";
import JobSidebar from "@/components/jobs/JobSidebar";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, LinkIcon, Phone, Mail, Facebook, Twitter, Linkedin, Bookmark, MapPin, Share2 } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useJobs } from "@/context/JobContext";
import { SubscriptionGateModal } from "@/components/modals/SubscriptionGateModal";

export default function JobDetailsPage() {
    const params = useParams();
    const router = useRouter();
    const { getJob, checkAccess, applyToJob, saveJob, isJobSaved, hasApplied } = useJobs();
    const [isGateOpen, setIsGateOpen] = useState(false);

    // Get Job ID from params
    const jobId = Array.isArray(params.id) ? params.id[0] : params.id;
    const job = getJob(jobId!);

    if (!job) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center py-20 bg-slate-50 dark:bg-slate-900">
                <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-xl text-center max-w-md">
                    <h2 className="text-2xl font-bold mb-4 text-slate-800 dark:text-white">Job Not Found</h2>
                    <p className="text-slate-500 mb-6">The job posting you are looking for may have expired or been removed.</p>
                    <Link href="/candidate/jobs" className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
                        Browse Other Jobs
                    </Link>
                </div>
            </div>
        );
    }

    const handleApply = () => {
        // 1. Check Access
        const access = checkAccess(job.id);
        if (!access.allowed) {
            setIsGateOpen(true);
            return;
        }

        // 2. If already applied, maybe show message? 
        if (hasApplied(job.id)) {
            router.push("/candidate/applications");
            return;
        }

        // 3. Apply logic
        applyToJob(job.id);

        // 4. Redirect to applications or success
        // Simulating a success flow or just redirecting to application list
        router.push("/candidate/applications");
    };

    const isSaved = isJobSaved(job.id);
    const applied = hasApplied(job.id);

    return (
        <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-12">
            <div className="container mx-auto px-4 max-w-7xl">

                <SubscriptionGateModal
                    isOpen={isGateOpen}
                    onClose={() => setIsGateOpen(false)}
                />

                {/* Header */}
                <div className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm mb-8">
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                        <div className="h-24 w-24 shrink-0 rounded-2xl bg-white p-2 border border-slate-100 shadow-sm flex items-center justify-center overflow-hidden">
                            {job.logo ? <img src={job.logo} alt={job.company} className="w-full h-full object-contain" /> : <span className="text-4xl text-slate-300 font-bold">{job.company.charAt(0)}</span>}
                        </div>
                        <div className="flex-1 w-full">
                            <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-3">
                                <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">{job.title}</h1>
                                <div className="flex flex-wrap gap-2">
                                    {job.region && (
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${job.region === 'India'
                                                ? 'bg-green-50 text-green-600 border-green-200'
                                                : 'bg-amber-50 text-amber-600 border-amber-200'
                                            }`}>
                                            {job.region}
                                        </span>
                                    )}
                                    <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 border border-indigo-100 text-xs font-bold uppercase tracking-wider">{job.type}</span>
                                </div>
                            </div>
                            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                                <span className="flex items-center gap-1.5">
                                    <MapPin size={16} className="text-indigo-500" /> {job.location}
                                </span>
                                <span className="hidden md:inline text-slate-300">|</span>
                                <span className="flex items-center gap-1.5">
                                    <LinkIcon size={16} className="text-indigo-500" /> {job.company}
                                </span>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 w-full md:w-auto mt-4 md:mt-0">
                            <button
                                onClick={() => saveJob(job.id)}
                                className={`h-12 w-12 rounded-xl border flex items-center justify-center transition-all ${isSaved ? 'bg-pink-50 text-pink-500 border-pink-200' : 'bg-white text-slate-400 border-slate-200 hover:text-pink-500 hover:border-pink-200'}`}
                            >
                                <Bookmark size={20} fill={isSaved ? "currentColor" : "none"} />
                            </button>
                            <button
                                onClick={handleApply}
                                disabled={applied}
                                className={`h-12 px-8 rounded-xl font-bold text-sm tracking-wide shadow-lg transition-all flex items-center gap-2 ${applied
                                        ? 'bg-green-600 text-white cursor-default'
                                        : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-500/30 hover:scale-[1.02]'
                                    }`}
                            >
                                {applied ? 'Applied' : 'Apply Now'} {!applied && <ArrowRight size={16} />}
                            </button>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Left Column: Description */}
                    <div className="flex-1">
                        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 md:p-8 border border-slate-200 dark:border-slate-800 shadow-sm">
                            <div className="prose prose-slate dark:prose-invert max-w-none">
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Job Description</h3>
                                <div className="text-slate-600 dark:text-slate-300 leading-relaxed mb-8 whitespace-pre-line">
                                    {job.description}
                                </div>

                                {job.requirements && job.requirements.length > 0 && (
                                    <>
                                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Responsibilities & Requirements</h3>
                                        <ul className="list-disc pl-5 space-y-2 mb-8 text-slate-600 dark:text-slate-300">
                                            {job.requirements.map((req, index) => (
                                                <li key={index}>{req}</li>
                                            ))}
                                        </ul>
                                    </>
                                )}

                                {job.benefits && job.benefits.length > 0 && (
                                    <>
                                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Benefits</h3>
                                        <ul className="list-disc pl-5 space-y-2 mb-8 text-slate-600 dark:text-slate-300">
                                            {job.benefits.map((ben, index) => (
                                                <li key={index}>{ben}</li>
                                            ))}
                                        </ul>
                                    </>
                                )}

                                <div className="flex items-center gap-4 mt-8 pt-8 border-t border-slate-100 dark:border-slate-800">
                                    <span className="font-bold text-slate-900 dark:text-white">Share this job:</span>
                                    <button className="p-2 rounded-full bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-blue-600 transition-colors">
                                        <Facebook size={18} />
                                    </button>
                                    <button className="p-2 rounded-full bg-slate-100 hover:bg-sky-50 text-slate-600 hover:text-sky-500 transition-colors">
                                        <Twitter size={18} />
                                    </button>
                                    <button className="p-2 rounded-full bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-blue-700 transition-colors">
                                        <Linkedin size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Sidebar */}
                    <div className="w-full lg:w-[380px] shrink-0">
                        <JobSidebar job={job} />
                    </div>
                </div>

            </div>
        </div>
    );
}
