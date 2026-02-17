"use client";

import { MapPin } from "lucide-react";

export default function TopCompanies() {
    // 8 Unique Companies
    const companies = [
        { name: "Dribbble", location: "United States", logo: "Dr", color: "bg-pink-500", featured: true },
        { name: "Upwork", location: "Remote", logo: "Up", color: "bg-green-500", featured: false },
        { name: "Slack", location: "San Francisco", logo: "Sl", color: "bg-purple-500", featured: false },
        { name: "Notion", location: "New York", logo: "No", color: "bg-gray-800", featured: true },
        { name: "Spotify", location: "Stockholm", logo: "Sp", color: "bg-green-600", featured: false },
        { name: "Airbnb", location: "California", logo: "Ai", color: "bg-red-500", featured: false },
        { name: "Linear", location: "Remote", logo: "Li", color: "bg-indigo-600", featured: true },
        { name: "Figma", location: "London", logo: "Fi", color: "bg-orange-500", featured: false },
    ];

    return (
        <section className="py-12 bg-[var(--secondary-50)]">
            <div className="container">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl md:text-3xl font-bold text-[var(--neutral-900)]">
                        Top companies
                    </h2>
                    <div className="flex gap-2">
                        <button className="h-8 w-8 bg-white rounded-lg flex items-center justify-center text-[var(--neutral-400)] hover:bg-[var(--primary-700)] hover:text-white transition-colors text-sm">←</button>
                        <button className="h-8 w-8 bg-white rounded-lg flex items-center justify-center text-[var(--neutral-400)] hover:bg-[var(--primary-700)] hover:text-white transition-colors text-sm">→</button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {companies.map((comp, idx) => (
                        <div key={idx} className="bg-white p-4 rounded-xl border border-[var(--neutral-200)] hover:shadow-md transition-all text-center group cursor-pointer">
                            <div className="flex items-center gap-3 mb-4 text-left">
                                <div className={`h-10 w-10 rounded-lg flex items-center justify-center text-white font-bold ${comp.color}`}>
                                    {comp.logo}
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h3 className="font-bold text-[var(--neutral-900)] text-sm">{comp.name}</h3>
                                        {comp.featured && <span className="text-[9px] bg-red-50 text-red-500 px-1.5 py-0.5 rounded-sm font-bold">Featured</span>}
                                    </div>
                                    <div className="text-[10px] text-[var(--neutral-500)] flex items-center gap-1">
                                        <MapPin size={10} /> {comp.location}
                                    </div>
                                </div>
                            </div>

                            <button className="w-full py-2 bg-[var(--primary-100)] text-[var(--primary-700)] font-bold text-xs rounded-lg group-hover:bg-[var(--primary-700)] group-hover:text-white transition-colors">
                                Open Position
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
