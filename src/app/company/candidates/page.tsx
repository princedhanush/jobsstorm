"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Search, Filter, MapPin, Briefcase, Download, MessageSquare, Star, MoreHorizontal, Send, User } from "lucide-react";

export default function CandidateSearch() {
    const [expandedCandidate, setExpandedCandidate] = useState<number | null>(null);
    const [commentText, setCommentText] = useState("");

    // Mock Comments State
    const [comments, setComments] = useState<Record<number, Array<{ id: number, author: string, text: string, time: string }>>>({
        1: [
            { id: 1, author: "Alex Johnson", text: "Strong portfolio, especially the design system work.", time: "2h ago" },
            { id: 2, author: "Sarah Smith", text: "Agreed. Let's schedule a screening.", time: "1h ago" }
        ]
    });

    const candidates = [
        {
            id: 1,
            name: "Sarah Jenkins",
            role: "Senior Product Designer",
            location: "San Francisco, CA",
            experience: "8 years",
            skills: ["Figma", "UI/UX", "Prototyping", "Design Systems"],
            status: "New",
            avatar: "https://ui-avatars.com/api/?name=Sarah+Jenkins&background=random",
            isPremium: true,
        },
        {
            id: 2,
            name: "Michael Chen",
            role: "Frontend Developer",
            location: "Remote",
            experience: "5 years",
            skills: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
            status: "Screening",
            avatar: "https://ui-avatars.com/api/?name=Michael+Chen&background=random",
            isPremium: true,
        },
        {
            id: 3,
            name: "Emily Davis",
            role: "Marketing Manager",
            location: "New York, NY",
            experience: "6 years",
            skills: ["SEO", "Content Strategy", "Google Analytics"],
            status: "Interview",
            avatar: "https://ui-avatars.com/api/?name=Emily+Davis&background=random",
            isPremium: false,
        },
        {
            id: 4,
            name: "David Wilson",
            role: "DevOps Engineer",
            location: "Austin, TX",
            experience: "4 years",
            skills: ["AWS", "Docker", "Kubernetes", "CI/CD"],
            status: "Rejected",
            avatar: "https://ui-avatars.com/api/?name=David+Wilson&background=random",
            isPremium: false,
        },
    ];

    const toggleComments = (id: number) => {
        if (expandedCandidate === id) {
            setExpandedCandidate(null);
        } else {
            setExpandedCandidate(id);
        }
    };

    const handlePostComment = (candidateId: number) => {
        if (!commentText.trim()) return;

        const newComment = {
            id: Date.now(),
            author: "You",
            text: commentText,
            time: "Just now"
        };

        setComments({
            ...comments,
            [candidateId]: [...(comments[candidateId] || []), newComment]
        });
        setCommentText("");
    };

    return (
        <div className="p-6 lg:p-8 space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Candidate Search</h1>
                <p className="text-slate-500 dark:text-slate-400">Find and review potential candidates for your open roles.</p>
            </div>

            <Card padding="md" className="flex flex-col md:flex-row gap-4 items-center">
                <div className="flex-1 w-full relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search by name, role, or skills..."
                        className="w-full pl-10 pr-4 py-2.5 bg-transparent border-none outline-none text-slate-900 dark:text-white placeholder:text-slate-400"
                    />
                </div>
                <div className="hidden md:block w-px h-8 bg-slate-200 dark:bg-slate-700"></div>
                <div className="flex gap-4 w-full md:w-auto">
                    <select className="flex-1 md:w-48 px-4 py-2.5 rounded-lg border border-slate-200 bg-white text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white">
                        <option>All Roles</option>
                        <option>Design</option>
                        <option>Engineering</option>
                        <option>Marketing</option>
                    </select>
                    <button className="px-4 py-2.5 border border-slate-200 rounded-lg hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800 transition-colors">
                        <Filter className="h-5 w-5 text-slate-500" />
                    </button>
                </div>
            </Card>

            <div className="grid grid-cols-1 gap-6">
                {candidates.map((candidate) => (
                    <Card key={candidate.id} padding="none" className="group hover:border-indigo-200 dark:hover:border-indigo-900 transition-colors overflow-hidden">
                        <div className="p-6 flex flex-col md:flex-row gap-6">
                            <div className="flex-1 flex gap-4">
                                <img src={candidate.avatar} alt={candidate.name} className="h-16 w-16 rounded-xl object-cover" />
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 transition-colors">
                                            {candidate.name}
                                        </h3>
                                        {candidate.isPremium && (
                                            <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 text-xs font-bold border border-amber-200 dark:border-amber-800 flex items-center gap-1">
                                                <Star className="h-3 w-3 fill-current" />
                                                Premium
                                            </span>
                                        )}
                                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${candidate.status === "New" ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" :
                                            candidate.status === "Screening" ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400" :
                                                candidate.status === "Interview" ? "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400" :
                                                    "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                                            }`}>
                                            {candidate.status}
                                        </span>
                                    </div>
                                    <p className="text-slate-500 dark:text-slate-400 font-medium">{candidate.role}</p>

                                    <div className="flex flex-wrap gap-y-1 gap-x-4 text-sm text-slate-500 dark:text-slate-400 mt-2">
                                        <div className="flex items-center gap-1.5">
                                            <MapPin className="h-3.5 w-3.5" />
                                            {candidate.location}
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <Briefcase className="h-3.5 w-3.5" />
                                            {candidate.experience}
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap gap-2 mt-3">
                                        {candidate.skills.map((skill) => (
                                            <span key={skill} className="px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-600 dark:text-slate-300">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-row md:flex-col items-center md:items-end justify-between gap-4 border-t md:border-t-0 border-slate-100 dark:border-slate-800 pt-4 md:pt-0 mt-2 md:mt-0">
                                <div className="flex gap-2">
                                    <button className="p-2 text-slate-400 hover:text-yellow-500 hover:bg-yellow-50 dark:hover:bg-yellow-900/20 rounded-lg transition-colors" title="Shortlist">
                                        <Star className="h-5 w-5" />
                                    </button>
                                    <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg transition-colors" title="Download Resume">
                                        <Download className="h-5 w-5" />
                                    </button>
                                    <button
                                        onClick={() => toggleComments(candidate.id)}
                                        className={`p-2 rounded-lg transition-colors ${expandedCandidate === candidate.id
                                            ? "text-indigo-600 bg-indigo-50 dark:bg-indigo-900/20"
                                            : "text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                                            }`}
                                        title="Team Comments"
                                    >
                                        <MessageSquare className="h-5 w-5" />
                                    </button>
                                </div>
                                <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg transition-colors shadow-lg shadow-indigo-500/20">
                                    View Profile
                                </button>
                            </div>
                        </div>

                        {/* Comments Section */}
                        {expandedCandidate === candidate.id && (
                            <div className="bg-slate-50 dark:bg-slate-900/30 border-t border-slate-100 dark:border-slate-800 p-6 animate-in slide-in-from-top-2 duration-200">
                                <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                                    <MessageSquare className="h-4 w-4 text-indigo-500" />
                                    Team Discussion
                                </h4>

                                <div className="space-y-4 mb-4 max-h-60 overflow-y-auto">
                                    {comments[candidate.id]?.map((comment) => (
                                        <div key={comment.id} className="flex gap-3">
                                            <div className="h-8 w-8 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400 text-xs font-bold">
                                                {comment.author.charAt(0)}
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-baseline gap-2">
                                                    <span className="text-sm font-bold text-slate-900 dark:text-white">{comment.author}</span>
                                                    <span className="text-xs text-slate-500">{comment.time}</span>
                                                </div>
                                                <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">{comment.text}</p>
                                            </div>
                                        </div>
                                    ))}
                                    {(!comments[candidate.id] || comments[candidate.id].length === 0) && (
                                        <p className="text-sm text-slate-500 italic">No comments yet. Start the discussion!</p>
                                    )}
                                </div>

                                <div className="flex gap-3">
                                    <input
                                        type="text"
                                        value={commentText}
                                        onChange={(e) => setCommentText(e.target.value)}
                                        onKeyDown={(e) => e.key === "Enter" && handlePostComment(candidate.id)}
                                        placeholder="Add a comment..."
                                        className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                    />
                                    <button
                                        onClick={() => handlePostComment(candidate.id)}
                                        disabled={!commentText.trim()}
                                        className="p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                    >
                                        <Send className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        )}
                    </Card>
                ))}
            </div>
        </div>
    );
}
