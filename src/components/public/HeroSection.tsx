"use client";

import { useState, useRef, useEffect } from "react";
import { Search, Briefcase, Users, Building2, TrendingUp, ChevronDown } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [selectedCountry, setSelectedCountry] = useState({ name: "India", flag: "https://flagcdn.com/w20/in.png" });
    const dropdownRef = useRef<HTMLDivElement>(null);

    const countries = [
        { name: "India", flag: "https://flagcdn.com/w20/in.png" },
        { name: "Middle East", flag: "https://flagcdn.com/w20/ae.png" },
        { name: "Asia", flag: "https://flagcdn.com/w20/sg.png" },
        { name: "Europe", flag: "https://flagcdn.com/w20/eu.png" },
    ];

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <section className="relative pt-12 pb-16 bg-[var(--neutral-white)] overflow-hidden">
            <div className="container relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
                    {/* Left Column: Text & Search */}
                    <div className="flex-1 text-center lg:text-left">
                        <h1 className="text-4xl md:text-5xl font-extrabold text-[var(--neutral-900)] leading-[1.2] mb-4">
                            Find a job that suits <br className="hidden md:block" />
                            your <span className="text-[var(--primary-700)]">interest & skills.</span>
                        </h1>

                        <p className="text-[var(--neutral-500)] text-base mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                            Aliquam vitae turpis in diam convallis finibus in at risus. Nullam in scelerisque leo, eget sollicitudin velit vestibulum.
                        </p>

                        {/* Search Interface */}
                        <div className="bg-white p-2 rounded-xl shadow-lg shadow-[var(--primary-100)] border border-[var(--neutral-100)] max-w-xl mx-auto lg:mx-0 flex flex-col sm:flex-row items-center gap-2 relative z-50">
                            <div className="flex-1 flex items-center px-4 h-11 w-full border-b sm:border-b-0 sm:border-r border-[var(--neutral-200)]">
                                <Search className="text-[var(--neutral-400)] mr-2" size={18} />
                                <input type="text" placeholder="Job title, Keyword..." className="w-full text-sm outline-none text-[var(--neutral-900)] placeholder-[var(--neutral-400)]" />
                            </div>

                            {/* Custom Country Dropdown */}
                            <div className="flex-1 px-2 h-11 w-full relative" ref={dropdownRef}>
                                <button
                                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                    className="w-full h-full flex items-center justify-between px-2 text-sm outline-none bg-transparent text-[var(--neutral-900)] font-medium cursor-pointer hover:bg-gray-50 rounded-lg transition-colors"
                                >
                                    <div className="flex items-center gap-2">
                                        <img src={selectedCountry.flag} alt={selectedCountry.name} className="w-5 h-auto rounded-sm object-cover" />
                                        <span>{selectedCountry.name}</span>
                                    </div>
                                    <ChevronDown size={14} className={`text-[var(--neutral-400)] transition-transform ${isDropdownOpen ? "rotate-180" : ""}`} />
                                </button>

                                {isDropdownOpen && (
                                    <div className="absolute top-12 left-0 w-full bg-white border border-[var(--neutral-200)] rounded-xl shadow-xl py-2 flex flex-col gap-1 anim-fade-in z-50">
                                        {countries.map((country) => (
                                            <button
                                                key={country.name}
                                                onClick={() => {
                                                    setSelectedCountry(country);
                                                    setIsDropdownOpen(false);
                                                }}
                                                className={`flex items-center gap-3 px-4 py-2 hover:bg-[var(--primary-50)] text-sm text-left transition-colors ${selectedCountry.name === country.name ? "bg-[var(--primary-50)] text-[var(--primary-700)] font-semibold" : "text-[var(--neutral-700)]"}`}
                                            >
                                                <img src={country.flag} alt={country.name} className="w-5 h-auto rounded-sm" />
                                                {country.name}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <Link href="/jobs" className="h-11 px-6 bg-[var(--primary-700)] hover:bg-[var(--primary-900)] text-white text-sm font-medium rounded-lg transition-all w-full sm:w-auto flex items-center justify-center">
                                Find Job
                            </Link>
                        </div>

                        <div className="mt-3 text-[10px] sm:text-xs text-[var(--neutral-500)]">
                            Suggestion: <span className="text-[var(--neutral-900)] font-medium">Designer, Programming, <span className="text-[var(--primary-700)]">Digital Marketing</span>, Video, Animation</span>
                        </div>
                    </div>

                    {/* Right Column: Illustration */}
                    <div className="flex-1 relative max-w-lg lg:max-w-none mx-auto">
                        <div className="relative z-10 p-4">
                            <img
                                src="/assets/hero-illustration.png"
                                alt="Job Search Illustration"
                                className="w-full h-auto max-h-[400px] object-contain drop-shadow-lg mx-auto"
                            />
                        </div>
                    </div>
                </div>

                {/* Stats Row */}
                <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
                    <StatCard icon={Briefcase} count="1,75,324" label="Live Job" color="bg-purple-100 text-purple-600" />
                    <StatCard icon={Building2} count="97,354" label="Companies" color="bg-indigo-100 text-indigo-600" />
                    <StatCard icon={Users} count="38,47,154" label="Candidates" color="bg-pink-100 text-pink-600" />
                    <StatCard icon={TrendingUp} count="7,532" label="New Jobs" color="bg-orange-100 text-orange-600" />
                </div>
            </div>
        </section>
    );
}

function StatCard({ icon: Icon, count, label, color }: { icon: any, count: string, label: string, color: string }) {
    return (
        <div className="bg-white p-4 rounded-xl shadow-sm border border-[var(--neutral-100)] flex items-center gap-3 hover:-translate-y-1 transition-transform">
            <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${color}`}>
                <Icon size={20} />
            </div>
            <div>
                <div className="text-lg font-bold text-[var(--neutral-900)] leading-none mb-1">{count}</div>
                <div className="text-xs text-[var(--neutral-500)]">{label}</div>
            </div>
        </div>
    )
}
