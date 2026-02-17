"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Search, MapPin, Filter } from "lucide-react";
import { MOCK_JOBS } from "@/lib/mockData";
import JobCardList from "@/components/jobs/JobCardList";

export default function JobSearch() {
    const [searchQuery, setSearchQuery] = useState("");
    const [locationQuery, setLocationQuery] = useState("");

    const filteredJobs = MOCK_JOBS.filter(job =>
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.company.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="p-6 lg:p-8 max-w-7xl mx-auto space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Find Your Next Job</h1>
                    <p className="text-slate-500 dark:text-slate-400">Browse thousands of job openings from top companies.</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                    <Filter className="h-4 w-4" />
                    More Filters
                </button>
            </div>

            {/* Search Bar */}
            <Card padding="md" className="flex flex-col md:flex-row gap-4 items-center">
                <div className="flex-1 w-full relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Job title, keywords, or company"
                        className="w-full pl-10 pr-4 py-2.5 bg-transparent border-none outline-none text-slate-900 dark:text-white placeholder:text-slate-400"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <div className="hidden md:block w-px h-8 bg-slate-200 dark:bg-slate-700"></div>
                <div className="flex-1 w-full relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <input
                        type="text"
                        placeholder="City, state, or zip code"
                        className="w-full pl-10 pr-4 py-2.5 bg-transparent border-none outline-none text-slate-900 dark:text-white placeholder:text-slate-400"
                        value={locationQuery}
                        onChange={(e) => setLocationQuery(e.target.value)}
                    />
                </div>
                <button className="w-full md:w-auto px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg transition-colors shadow-lg shadow-indigo-500/20">
                    Search Jobs
                </button>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Filters Sidebar (Desktop) */}
                <div className="hidden lg:block space-y-6">
                    <div className="space-y-4">
                        <h3 className="font-semibold text-slate-900 dark:text-white">Job Type</h3>
                        <div className="space-y-2">
                            {["Full-time", "Part-time", "Contract", "Internship", "Freelance"].map((type) => (
                                <label key={type} className="flex items-center gap-2 cursor-pointer group">
                                    <input type="checkbox" className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                                    <span className="text-sm text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-200">{type}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h3 className="font-semibold text-slate-900 dark:text-white">Experience Level</h3>
                        <div className="space-y-2">
                            {["Entry Level", "Mid Level", "Senior Level", "Director", "Executive"].map((level) => (
                                <label key={level} className="flex items-center gap-2 cursor-pointer group">
                                    <input type="checkbox" className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                                    <span className="text-sm text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-200">{level}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h3 className="font-semibold text-slate-900 dark:text-white">Salary Range</h3>
                        <div className="space-y-2">
                            {["$0 - $50k", "$50k - $100k", "$100k - $150k", "$150k+"].map((range) => (
                                <label key={range} className="flex items-center gap-2 cursor-pointer group">
                                    <input type="checkbox" className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                                    <span className="text-sm text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-200">{range}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Job List */}
                <div className="lg:col-span-3 space-y-4">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-sm text-slate-500 dark:text-slate-400">Showing <span className="font-semibold text-slate-900 dark:text-white">{filteredJobs.length}</span> jobs</span>
                        <select className="text-sm border-none bg-transparent text-slate-600 dark:text-slate-300 font-medium focus:ring-0 cursor-pointer">
                            <option>Most Relevant</option>
                            <option>Newest First</option>
                            <option>Highest Salary</option>
                        </select>
                    </div>

                    {filteredJobs.length > 0 ? (
                        filteredJobs.map((job) => (
                            <JobCardList key={job.id} job={job} />
                        ))
                    ) : (
                        <div className="text-center py-8 text-slate-500">
                            No jobs found matching your criteria.
                        </div>
                    )}

                    <div className="flex justify-center mt-8">
                        <button className="px-6 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                            Load More Jobs
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
