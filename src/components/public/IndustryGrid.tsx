"use client";

import {
    Palette, BarChart, Megaphone, DollarSign,
    Monitor, PenTool, Briefcase, Users,
    ArrowRight
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function IndustryGrid() {
    const [activeCategory, setActiveCategory] = useState("Marketing");

    const categories = [
        { name: "Design", icon: Palette, count: 235 },
        { name: "Sales", icon: BarChart, count: 756 },
        { name: "Marketing", icon: Megaphone, count: 140 },
        { name: "Finance", icon: DollarSign, count: 325 },
        { name: "Technology", icon: Monitor, count: 436 },
        { name: "Engineering", icon: PenTool, count: 542 },
        { name: "Business", icon: Briefcase, count: 211 },
        { name: "Human Resource", icon: Users, count: 346 },
    ];

    return (
        <section className="py-12 bg-white">
            <div className="container">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl md:text-3xl font-bold text-[var(--neutral-900)]">
                        Explore by <span className="text-[var(--primary-700)]">category</span>
                    </h2>
                    <Link href="/jobs" className="text-sm font-semibold text-[var(--primary-700)] flex items-center gap-1 hover:gap-2 transition-all">
                        Show all jobs <ArrowRight size={14} />
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                    {categories.map((cat) => (
                        <div
                            key={cat.name}
                            onClick={() => setActiveCategory(cat.name)}
                            className={`p-5 rounded-xl border transition-all duration-300 cursor-pointer group ${activeCategory === cat.name
                                ? "bg-[var(--primary-700)] border-[var(--primary-700)] text-white"
                                : "bg-white border-[var(--neutral-200)] hover:border-[var(--primary-300)] hover:shadow-lg"
                                }`}
                        >
                            <div className={`h-10 w-10 rounded-lg flex items-center justify-center mb-4 text-xl ${activeCategory === cat.name ? "bg-white/20 text-white" : "bg-[var(--primary-100)] text-[var(--primary-700)]"
                                }`}>
                                <cat.icon size={20} />
                            </div>

                            <h3 className={`text-lg font-bold mb-1 ${activeCategory === cat.name ? "text-white" : "text-[var(--neutral-900)]"}`}>
                                {cat.name}
                            </h3>

                            <div className="flex items-center justify-between">
                                <span className={`text-xs ${activeCategory === cat.name ? "text-white/80" : "text-[var(--neutral-500)]"}`}>
                                    {cat.count} jobs available
                                </span>
                                <ArrowRight size={16} className={`opacity-0 group-hover:opacity-100 transition-opacity ${activeCategory === cat.name ? "text-white" : "text-[var(--neutral-900)]"}`} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
