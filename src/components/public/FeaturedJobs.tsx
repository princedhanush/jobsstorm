"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

type Region = "India" | "Middle East" | "Europe" | "Asia";

/* Mock Data with Regions */
const JOBS: (any & { region: Region })[] = [
    // India
    { id: 1, title: "Senior UX Designer", company: "Upwork", logo: "https://ui-avatars.com/api/?name=Upwork&background=65A30D&color=fff", location: "Bangalore, India", salary: "₹12L - ₹25L", remaining: "4 Days Remaining", type: "Contract Base", color: "bg-purple-100 text-purple-600", region: "India" },
    { id: 2, title: "Software Engineer", company: "Zomato", logo: "https://ui-avatars.com/api/?name=Zomato&background=cb202d&color=fff", location: "Delhi, India", salary: "₹18L - ₹30L", remaining: "2 Days Remaining", type: "Full Time", color: "bg-red-100 text-red-600", region: "India" },

    // Middle East
    { id: 3, title: "Product Manager", company: "Careem", logo: "https://ui-avatars.com/api/?name=Careem&background=00A651&color=fff", location: "Dubai, UAE", salary: "AED 25k - 40k", remaining: "1 Week Remaining", type: "Full Time", color: "bg-green-100 text-green-600", region: "Middle East" },
    { id: 4, title: "DevOps Engineer", company: "Noon", logo: "https://ui-avatars.com/api/?name=Noon&background=F7E200&color=000", location: "Riyadh, KSA", salary: "SAR 20k - 35k", remaining: "5 Days Remaining", type: "Full Time", color: "bg-yellow-100 text-yellow-800", region: "Middle East" },

    // Asia
    { id: 5, title: "Frontend Developer", company: "Grab", logo: "https://ui-avatars.com/api/?name=Grab&background=00B140&color=fff", location: "Singapore", salary: "SGD 6k - 9k", remaining: "3 Days Remaining", type: "Full Time", color: "bg-green-100 text-green-600", region: "Asia" },
    { id: 6, title: "Data Analyst", company: "Gojek", logo: "https://ui-avatars.com/api/?name=Gojek&background=00AA13&color=fff", location: "Jakarta, Indonesia", salary: "$3k - $5k", remaining: "1 Week Remaining", type: "Contract Base", color: "bg-green-100 text-green-600", region: "Asia" },

    // Europe
    { id: 7, title: "Backend Engineer", company: "Spotify", logo: "https://ui-avatars.com/api/?name=Spotify&background=1DB954&color=fff", location: "Stockholm, Sweden", salary: "€60k - €85k", remaining: "2 Weeks Remaining", type: "Full Time", color: "bg-green-100 text-green-600", region: "Europe" },
    { id: 8, title: "UI/UX Designer", company: "Klarna", logo: "https://ui-avatars.com/api/?name=Klarna&background=FFB3C7&color=000", location: "Berlin, Germany", salary: "€55k - €75k", remaining: "1 Week Remaining", type: "Full Time", color: "bg-pink-100 text-pink-600", region: "Europe" },
];

export default function FeaturedJobs() {
    const [activeTab, setActiveTab] = useState<Region>("India");

    const filteredJobs = JOBS.filter(job => job.region === activeTab);

    return (
        <section className="py-12 bg-white">
            <div className="container">
                <div className="flex flex-col md:flex-row items-center justify-between mb-6 gap-4">
                    <h2 className="text-2xl md:text-3xl font-bold text-[var(--neutral-900)]">
                        Featured job
                    </h2>

                    {/* Region Tabs */}
                    <div className="flex gap-2">
                        {["India", "Middle East", "Europe", "Asia"].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab as Region)}
                                className={`px-4 py-1.5 rounded-md text-xs font-medium border transition-all ${activeTab === tab
                                    ? "bg-[var(--primary-700)] text-white border-[var(--primary-700)]"
                                    : "bg-white text-[var(--neutral-500)] border-[var(--neutral-200)] hover:border-[var(--primary-300)]"
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    <Link href="/jobs" className="hidden md:flex items-center gap-1 text-xs font-semibold text-[var(--primary-700)] border border-[var(--neutral-200)] px-3 py-1.5 rounded-lg hover:bg-[var(--primary-50)]">
                        View All <ArrowRight size={14} />
                    </Link>
                </div>

                {/* Job List */}
                <div className="space-y-3">
                    {filteredJobs.length > 0 ? (
                        filteredJobs.map((job) => (
                            <div key={job.id} className="p-4 bg-white border border-[var(--neutral-200)] rounded-xl hover:border-[var(--primary-500)] hover:shadow-sm transition-all flex flex-col md:flex-row items-center gap-4">
                                {/* Logo & Info */}
                                <div className="flex items-center gap-4 flex-1 w-full">
                                    <img src={job.logo} alt={job.company} className="h-10 w-10 rounded-lg" />
                                    <div>
                                        <div className="flex items-center gap-2 mb-0.5">
                                            <h3 className="font-bold text-[var(--neutral-900)] text-base">{job.title}</h3>
                                            <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${job.color} bg-opacity-10`}>
                                                {job.type}
                                            </span>
                                        </div>
                                        <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--neutral-500)]">
                                            <span className="flex items-center gap-1">
                                                <span className="w-1 h-1 rounded-full bg-[var(--neutral-400)]" /> {job.location}
                                            </span>
                                            <span>{job.salary}</span>
                                            <span className="text-[var(--neutral-400)]">{job.remaining}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Action */}
                                <div className="flex items-center gap-4 w-full md:w-auto mt-2 md:mt-0 justify-between md:justify-end">
                                    <button className="text-[var(--neutral-400)] hover:text-[var(--primary-700)]">
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
                                    </button>
                                    <button className="px-5 py-2 bg-[var(--primary-700)] hover:bg-[var(--primary-900)] text-white text-xs font-bold rounded-lg transition-all flex items-center gap-2">
                                        Apply Now <ArrowRight size={14} />
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-10 text-[var(--neutral-500)]">
                            No active jobs found for {activeTab}.
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
