"use client";

import { Bookmark, MapPin, Clock, ArrowRight, ShieldCheck, Globe } from "lucide-react"; // Added Icons
import Image from "next/image";
import Link from "next/link";
import { Job } from "@/lib/mockData";
import { useJobs } from "@/context/JobContext";
import { useState } from "react";
import { SubscriptionGateModal } from "@/components/modals/SubscriptionGateModal";
import { useRouter } from "next/navigation";

export default function JobCardList({ job }: { job: Job }) {
    const { checkAccess } = useJobs();
    const router = useRouter();
    const [isGateOpen, setIsGateOpen] = useState(false);

    const handleApply = (e: React.MouseEvent) => {
        e.preventDefault();

        // Navigation Logic:
        // If we want to support "Go to Page" -> "Then Check Access", we just navigate.
        // We need to determine if we are in admin/candidate/public context.
        // A simple check: if window location or router path starts with /candidate, go to /candidate/jobs/[id]

        const path = window.location.pathname;
        if (path.startsWith('/candidate')) {
            router.push(`/candidate/jobs/${job.id}`);
        } else {
            // Public
            router.push(`/jobs/${job.id}`);
        }
    };

    const getRegionBadge = (region: string) => {
        if (region === 'India') {
            return (
                <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-50 text-green-600 text-[10px] font-bold uppercase tracking-wider border border-green-200">
                    <img src="https://flagcdn.com/in.svg" width={12} height={9} alt="India" className="rounded-sm" />
                    India
                </span>
            );
        }
        return (
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 text-amber-600 text-[10px] font-bold uppercase tracking-wider border border-amber-200">
                <Globe size={10} />
                {region}
            </span>
        );
    };

    return (
        <>
            <div className="group bg-white rounded-xl p-5 border border-[var(--neutral-100)] hover:border-[var(--primary-200)] hover:shadow-lg transition-all duration-300 flex flex-col md:flex-row items-center gap-6">

                {/* Logo */}
                <div className="h-14 w-14 rounded-xl flex items-center justify-center shrink-0 bg-gray-50 border border-gray-100 overflow-hidden">
                    <img src={job.logo} alt={job.company} className="w-full h-full object-cover" />
                </div>

                {/* Content */}
                <div className="flex-1 w-full text-center md:text-left">
                    <div className="flex flex-col md:flex-row md:items-center gap-2 mb-2 justify-center md:justify-start">
                        <h3 className="text-lg font-bold text-[var(--neutral-900)] group-hover:text-[var(--primary-700)] transition-colors">
                            {job.title}
                        </h3>
                        <div className="flex gap-2 justify-center md:justify-start items-center">
                            {/* Region Badge */}
                            {job.region && getRegionBadge(job.region)}

                            <span className={`px-2 py-0.5 rounded-full bg-purple-100 text-purple-600 bg-opacity-20 text-[10px] font-bold uppercase tracking-wider`}>
                                {job.type}
                            </span>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-2 text-xs text-[var(--neutral-500)]">
                        <span className="flex items-center gap-1">
                            <MapPin size={12} /> {job.location}
                        </span>
                        <span className="flex items-center gap-1">
                            <span className="font-semibold text-[var(--neutral-700)]">{job.salary}</span>
                        </span>
                        <span className="flex items-center gap-1 text-[var(--neutral-400)]">
                            <Clock size={12} /> {job.postedAt}
                        </span>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 w-full md:w-auto justify-center">
                    <button className="h-10 w-10 flex items-center justify-center rounded-lg border border-[var(--neutral-200)] text-[var(--neutral-400)] hover:text-[var(--primary-600)] hover:border-[var(--primary-200)] transition-all">
                        <Bookmark size={18} />
                    </button>
                    <button
                        onClick={handleApply}
                        className="h-10 px-6 flex items-center justify-center rounded-lg bg-[var(--primary-100)] text-[var(--primary-700)] font-bold text-sm hover:bg-[var(--primary-700)] hover:text-white transition-all group/btn"
                    >
                        Apply Now <ArrowRight size={16} className="ml-2 transition-transform group-hover/btn:translate-x-1" />
                    </button>
                </div>
            </div>

            <SubscriptionGateModal
                isOpen={isGateOpen}
                onClose={() => setIsGateOpen(false)}
            />
        </>
    );
}
