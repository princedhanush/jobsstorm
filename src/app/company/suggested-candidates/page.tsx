"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Search, Filter, MapPin, Briefcase, Star, MessageSquare, Zap, CheckCircle, XCircle } from "lucide-react";

export default function SuggestedCandidatesPage() {
    const [filterRole, setFilterRole] = useState("All Roles");

    const suggestedCandidates = [
        {
            id: 1,
            name: "Alex Morgan",
            role: "Senior UX Designer",
            location: "San Francisco, CA",
            experience: "7 years",
            matchScore: 98,
            skills: ["Figma", "User Research", "Prototyping", "Design Systems"],
            avatar: "https://ui-avatars.com/api/?name=Alex+Morgan&background=random",
            matchReasons: ["Skills match 100%", "Location preference match", "Experience level match"],
        },
        {
            id: 2,
            name: "James Lee",
            role: "Full Stack Developer",
            location: "Remote",
            experience: "5 years",
            matchScore: 95,
            skills: ["React", "Node.js", "PostgreSQL", "AWS"],
            avatar: "https://ui-avatars.com/api/?name=James+Lee&background=random",
            matchReasons: ["Tech stack match", "Remote work available"],
        },
        {
            id: 3,
            name: "Sarah Connor",
            role: "Product Manager",
            location: "Los Angeles, CA",
            experience: "6 years",
            matchScore: 92,
            skills: ["Agile", "Roadmapping", "Data Analysis", "Jira"],
            avatar: "https://ui-avatars.com/api/?name=Sarah+Connor&background=random",
            matchReasons: ["Industry experience", "Leadership skills"],
        },
        {
            id: 4,
            name: "David Kim",
            role: "DevOps Engineer",
            location: "New York, NY",
            experience: "4 years",
            matchScore: 88,
            skills: ["Docker", "Kubernetes", "CI/CD", "Terraform"],
            avatar: "https://ui-avatars.com/api/?name=David+Kim&background=random",
            matchReasons: ["Certifications match", "Availability"],
        },
        {
            id: 5,
            name: "Emily Chen",
            role: "Marketing Specialist",
            location: "Chicago, IL",
            experience: "3 years",
            matchScore: 85,
            skills: ["SEO", "Content Marketing", "Google Analytics", "Social Media"],
            avatar: "https://ui-avatars.com/api/?name=Emily+Chen&background=random",
            matchReasons: ["Budget fit", "Creative portfolio"],
        },
        {
            id: 6,
            name: "Michael Brown",
            role: "Data Scientist",
            location: "Boston, MA",
            experience: "5 years",
            matchScore: 82,
            skills: ["Python", "Machine Learning", "SQL", "Tableau"],
            avatar: "https://ui-avatars.com/api/?name=Michael+Brown&background=random",
            matchReasons: ["Education match", "Project experience"],
        },
    ];

    const filteredCandidates = filterRole === "All Roles"
        ? suggestedCandidates
        : suggestedCandidates.filter(c => c.role.includes(filterRole));

    return (
        <div className="p-6 lg:p-8 space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Zap className="h-6 w-6 text-yellow-500 fill-yellow-500" />
                    Suggested Candidates
                </h1>
                <p className="text-slate-500 dark:text-slate-400">AI-powered recommendations based on your open job postings.</p>
            </div>

            <Card padding="md" className="flex flex-col md:flex-row gap-4 items-center">
                <div className="flex-1 w-full relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search suggestions..."
                        className="w-full pl-10 pr-4 py-2.5 bg-transparent border-none outline-none text-slate-900 dark:text-white placeholder:text-slate-400"
                    />
                </div>
                <div className="hidden md:block w-px h-8 bg-slate-200 dark:bg-slate-700"></div>
                <div className="flex gap-4 w-full md:w-auto">
                    <select
                        value={filterRole}
                        onChange={(e) => setFilterRole(e.target.value)}
                        className="flex-1 md:w-48 px-4 py-2.5 rounded-lg border border-slate-200 bg-white text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    >
                        <option>All Roles</option>
                        <option>Designer</option>
                        <option>Developer</option>
                        <option>Manager</option>
                        <option>Engineer</option>
                        <option>Marketing</option>
                        <option>Data</option>
                    </select>
                    <button className="px-4 py-2.5 border border-slate-200 rounded-lg hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800 transition-colors">
                        <Filter className="h-5 w-5 text-slate-500" />
                    </button>
                </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredCandidates.map((candidate) => (
                    <Card key={candidate.id} padding="none" className="overflow-hidden group hover:border-indigo-200 dark:hover:border-indigo-900 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10">
                        <div className="p-6">
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex gap-4">
                                    <img src={candidate.avatar} alt={candidate.name} className="h-14 w-14 rounded-xl object-cover" />
                                    <div>
                                        <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 transition-colors">
                                            {candidate.name}
                                        </h3>
                                        <p className="text-sm text-slate-500 dark:text-slate-400">{candidate.role}</p>
                                    </div>
                                </div>
                                <div className="flex flex-col items-end">
                                    <div className="flex items-center gap-1 text-green-600 dark:text-green-400 font-bold bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded-lg text-sm">
                                        <span className="text-lg">{candidate.matchScore}%</span>
                                        <span className="text-xs font-medium">Match</span>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-3 mb-6">
                                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                                    <MapPin className="h-4 w-4 text-slate-400" />
                                    {candidate.location}
                                </div>
                                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                                    <Briefcase className="h-4 w-4 text-slate-400" />
                                    {candidate.experience} Experience
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2 mb-6">
                                {candidate.skills.slice(0, 3).map((skill) => (
                                    <span key={skill} className="px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-600 dark:text-slate-300">
                                        {skill}
                                    </span>
                                ))}
                                {candidate.skills.length > 3 && (
                                    <span className="px-2 py-1 rounded-md bg-slate-50 dark:bg-slate-800/50 text-xs font-medium text-slate-500">
                                        +{candidate.skills.length - 3}
                                    </span>
                                )}
                            </div>

                            <div className="bg-indigo-50 dark:bg-indigo-900/20 rounded-lg p-3 mb-6">
                                <p className="text-xs font-semibold text-indigo-900 dark:text-indigo-200 mb-2 uppercase tracking-wide">Why they're a match</p>
                                <ul className="space-y-1">
                                    {candidate.matchReasons.map((reason, index) => (
                                        <li key={index} className="flex items-start gap-2 text-xs text-indigo-700 dark:text-indigo-300">
                                            <CheckCircle className="h-3.5 w-3.5 mt-0.5 shrink-0" />
                                            {reason}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <button className="flex items-center justify-center gap-2 px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                                    <Star className="h-4 w-4" />
                                    Save
                                </button>
                                <button className="flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg transition-colors shadow-lg shadow-indigo-500/20">
                                    <MessageSquare className="h-4 w-4" />
                                    Contact
                                </button>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}
