"use client";

import { Search, MapPin, Grid, List, SlidersHorizontal, ChevronDown } from "lucide-react";

export default function JobFilters() {
    return (
        <div className="space-y-6">
            {/* Main Search Bar */}
            <div className="bg-white p-3 rounded-xl shadow-sm border border-[var(--neutral-100)] flex flex-col md:flex-row items-center gap-2">
                <div className="flex-1 flex items-center px-3 h-10 w-full md:border-r border-[var(--neutral-200)]">
                    <Search className="text-[var(--neutral-400)] mr-2" size={18} />
                    <input
                        type="text"
                        placeholder="Job tittle, Keyword..."
                        className="w-full text-sm outline-none text-[var(--neutral-900)] placeholder-[var(--neutral-400)]"
                    />
                </div>
                <div className="flex-1 flex items-center px-3 h-10 w-full md:border-r border-[var(--neutral-200)]">
                    <MapPin className="text-[var(--neutral-400)] mr-2" size={18} />
                    <input
                        type="text"
                        placeholder="Location"
                        className="w-full text-sm outline-none text-[var(--neutral-900)] placeholder-[var(--neutral-400)]"
                    />
                </div>
                <div className="flex-1 flex items-center px-3 h-10 w-full md:border-r border-[var(--neutral-200)]">
                    <Grid className="text-[var(--neutral-400)] mr-2" size={18} />
                    <select className="w-full text-sm outline-none text-[var(--neutral-500)] bg-transparent cursor-pointer">
                        <option>Select Category</option>
                        <option>Design</option>
                        <option>Development</option>
                        <option>Marketing</option>
                    </select>
                </div>
                <div className="flex items-center px-4 cursor-pointer text-[var(--neutral-500)] text-sm font-medium hover:text-[var(--primary-700)] transition-colors">
                    Advance Filter <ChevronDown size={14} className="ml-1" />
                </div>
                <button className="h-10 px-8 bg-[var(--primary-700)] hover:bg-[var(--primary-900)] text-white text-sm font-medium rounded-lg transition-all w-full md:w-auto">
                    Find Job
                </button>
            </div>

            {/* Sub Filters & Sorting */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
                    <span className="px-4 py-1.5 rounded-full bg-[var(--primary-50)] text-[var(--primary-700)] text-xs font-semibold border border-[var(--primary-100)] flex items-center gap-2 cursor-pointer">
                        Design <span className="hover:bg-[var(--primary-200)] rounded-full p-0.5">×</span>
                    </span>
                    <span className="px-4 py-1.5 rounded-full bg-[var(--primary-50)] text-[var(--primary-700)] text-xs font-semibold border border-[var(--primary-100)] flex items-center gap-2 cursor-pointer">
                        New York <span className="hover:bg-[var(--primary-200)] rounded-full p-0.5">×</span>
                    </span>
                    <button className="text-xs text-[var(--neutral-500)] hover:text-[var(--primary-700)] font-medium">Clear all</button>
                </div>

                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                        <span className="text-xs text-[var(--neutral-500)]">Sort by:</span>
                        <select className="text-xs font-semibold text-[var(--neutral-900)] bg-transparent outline-none cursor-pointer border-none p-0">
                            <option>Latest</option>
                            <option>Oldest</option>
                        </select>
                    </div>
                    <div className="h-4 w-px bg-[var(--neutral-300)]"></div>
                    <div className="flex items-center gap-2">
                        <select className="text-xs font-semibold text-[var(--neutral-900)] bg-transparent outline-none cursor-pointer border-none p-0">
                            <option>12 per page</option>
                            <option>24 per page</option>
                        </select>
                    </div>
                    <div className="flex bg-white rounded-lg border border-[var(--neutral-200)] p-1 ml-2">
                        <button className="p-1.5 rounded text-[var(--neutral-400)] hover:bg-[var(--neutral-100)]">
                            <Grid size={16} />
                        </button>
                        <button className="p-1.5 rounded bg-[var(--neutral-100)] text-[var(--neutral-900)] shadow-sm">
                            <List size={16} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
