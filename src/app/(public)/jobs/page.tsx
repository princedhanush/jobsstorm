"use client";

import JobFilters from "@/components/jobs/JobFilters";
import JobCardList from "@/components/jobs/JobCardList";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { MOCK_JOBS } from "@/lib/mockData";

export default function JobsPage() {
    return (
        <div className="bg-[var(--neutral-50)] min-h-screen py-8">
            <div className="container max-w-5xl mx-auto px-4">

                <JobFilters />

                <div className="mt-8 space-y-4">
                    {MOCK_JOBS.map((job) => (
                        <JobCardList key={job.id} job={job} />
                    ))}
                </div>

                {/* Pagination */}
                <div className="mt-12 flex items-center justify-center gap-2">
                    <button className="h-10 w-10 flex items-center justify-center rounded-full bg-white border border-[var(--neutral-200)] text-[var(--neutral-400)] hover:border-[var(--primary-500)] hover:text-[var(--primary-500)] transition-all">
                        <ChevronLeft size={18} />
                    </button>
                    <button className="h-10 w-10 flex items-center justify-center rounded-full bg-[var(--primary-700)] text-white font-bold shadow-lg shadow-[var(--primary-200)]">
                        01
                    </button>
                    <button className="h-10 w-10 flex items-center justify-center rounded-full bg-white border border-[var(--neutral-200)] text-[var(--neutral-500)] hover:border-[var(--primary-500)] hover:text-[var(--primary-500)] transition-all">
                        02
                    </button>
                    <button className="h-10 w-10 flex items-center justify-center rounded-full bg-white border border-[var(--neutral-200)] text-[var(--neutral-500)] hover:border-[var(--primary-500)] hover:text-[var(--primary-500)] transition-all">
                        03
                    </button>
                    <span className="text-[var(--neutral-400)] px-2">...</span>
                    <button className="h-10 w-10 flex items-center justify-center rounded-full bg-white border border-[var(--neutral-200)] text-[var(--neutral-500)] hover:border-[var(--primary-500)] hover:text-[var(--primary-500)] transition-all">
                        05
                    </button>
                    <button className="h-10 w-10 flex items-center justify-center rounded-full bg-[var(--primary-50)] text-[var(--primary-700)] border border-[var(--primary-100)] hover:bg-[var(--primary-100)] transition-all">
                        <ChevronRight size={18} />
                    </button>
                </div>

            </div>
        </div>
    );
}
