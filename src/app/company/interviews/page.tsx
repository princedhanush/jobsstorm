"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import Link from "next/link";
import {
    Calendar, Clock, Video, MapPin, Plus, MoreHorizontal,
    Sparkles, MessageSquare, CheckCircle, X, User, Copy, ExternalLink
} from "lucide-react";

export default function InterviewHubPage() {
    const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
    const [isQuestionGenOpen, setIsQuestionGenOpen] = useState(false);

    // Mock Data
    const [interviews, setInterviews] = useState([
        {
            id: 1,
            candidate: "Sarah Jenkins",
            role: "Product Designer",
            date: "2025-12-02",
            time: "10:00 AM",
            type: "Video Call",
            status: "Scheduled",
            meetLink: "https://meet.google.com/abc-defg-hij",
            avatar: "https://ui-avatars.com/api/?name=Sarah+Jenkins&background=random"
        },
        {
            id: 2,
            candidate: "Michael Chen",
            role: "Frontend Developer",
            date: "2025-12-02",
            time: "02:00 PM",
            type: "On-site",
            status: "Scheduled",
            meetLink: "",
            avatar: "https://ui-avatars.com/api/?name=Michael+Chen&background=random"
        },
        {
            id: 3,
            candidate: "Emily Davis",
            role: "Marketing Manager",
            date: "2025-12-01",
            time: "11:30 AM",
            type: "Video Call",
            status: "Completed",
            meetLink: "https://meet.google.com/xyz-uvwx-yz",
            avatar: "https://ui-avatars.com/api/?name=Emily+Davis&background=random"
        }
    ]);

    const [generatedQuestions, setGeneratedQuestions] = useState<string[]>([]);
    const [selectedRole, setSelectedRole] = useState("Frontend Developer");
    const [isGenerating, setIsGenerating] = useState(false);

    const handleSchedule = (e: React.FormEvent) => {
        e.preventDefault();
        const form = e.target as HTMLFormElement;
        const formData = new FormData(form);

        const newInterview = {
            id: interviews.length + 1,
            candidate: formData.get("candidate") as string,
            role: formData.get("role") as string,
            date: formData.get("date") as string,
            time: formData.get("time") as string,
            type: formData.get("type") as string,
            status: "Scheduled",
            meetLink: formData.get("meetLink") as string,
            avatar: `https://ui-avatars.com/api/?name=${formData.get("candidate")}&background=random`
        };

        setInterviews([newInterview, ...interviews]);
        setIsScheduleModalOpen(false);
    };

    const generateQuestions = () => {
        setIsGenerating(true);
        // Mock AI generation delay
        setTimeout(() => {
            const questions = {
                "Frontend Developer": [
                    "Can you explain the virtual DOM and how it improves performance in React?",
                    "Describe a challenging bug you faced in a recent project and how you solved it.",
                    "How do you handle state management in complex applications?",
                    "What is your approach to optimizing website performance and Core Web Vitals?"
                ],
                "Product Designer": [
                    "Walk me through your design process from concept to final prototype.",
                    "How do you handle feedback from stakeholders that conflicts with user research?",
                    "Describe a time you had to design for accessibility. What challenges did you face?",
                    "What tools do you use for prototyping and why?"
                ],
                "Marketing Manager": [
                    "How do you measure the ROI of a social media campaign?",
                    "Describe a successful go-to-market strategy you led.",
                    "How do you handle a PR crisis?",
                    "What is your experience with marketing automation tools?"
                ]
            };
            setGeneratedQuestions(questions[selectedRole as keyof typeof questions] || ["Please select a valid role."]);
            setIsGenerating(false);
        }, 1500);
    };

    return (
        <div className="p-6 lg:p-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <Calendar className="h-6 w-6 text-indigo-600" />
                        Smart Interview Hub
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400">Manage schedules and prepare with AI-assisted tools.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="secondary" onClick={() => setIsQuestionGenOpen(true)} className="flex items-center gap-2">
                        <Sparkles className="h-4 w-4 text-amber-500" />
                        AI Question Gen
                    </Button>
                    <Button onClick={() => setIsScheduleModalOpen(true)} className="flex items-center gap-2">
                        <Plus className="h-4 w-4" />
                        Schedule Interview
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Upcoming Interviews List */}
                <div className="lg:col-span-2 space-y-6">
                    <Card padding="none" className="overflow-hidden">
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Upcoming Interviews</h3>
                        </div>
                        <div className="divide-y divide-slate-100 dark:divide-slate-800">
                            {interviews.filter(i => i.status === "Scheduled").map((interview) => (
                                <div key={interview.id} className="p-6 hover:bg-slate-50 dark:hover:bg-slate-900/20 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                    <div className="flex items-center gap-4">
                                        <img src={interview.avatar} alt={interview.candidate} className="h-12 w-12 rounded-full" />
                                        <div>
                                            <h4 className="font-bold text-slate-900 dark:text-white">{interview.candidate}</h4>
                                            <p className="text-sm text-slate-500">{interview.role}</p>
                                            <div className="flex items-center gap-3 mt-1 text-xs text-slate-500">
                                                <span className="flex items-center gap-1">
                                                    <Calendar className="h-3 w-3" /> {interview.date}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <Clock className="h-3 w-3" /> {interview.time}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        {interview.meetLink && (
                                            <a
                                                href={interview.meetLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-600 text-white hover:bg-indigo-500 transition-colors"
                                            >
                                                <Video className="h-3 w-3" />
                                                Join Meet
                                            </a>
                                        )}
                                        <Link href="/company/messages" className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-lg transition-colors" title="Message Candidate">
                                            <MessageSquare className="h-5 w-5" />
                                        </Link>
                                        <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-lg transition-colors">
                                            <MoreHorizontal className="h-5 w-5" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                            {interviews.filter(i => i.status === "Scheduled").length === 0 && (
                                <div className="p-8 text-center text-slate-500">
                                    No upcoming interviews scheduled.
                                </div>
                            )}
                        </div>
                    </Card>

                    <Card padding="none" className="overflow-hidden opacity-75">
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Past Interviews</h3>
                        </div>
                        <div className="divide-y divide-slate-100 dark:divide-slate-800">
                            {interviews.filter(i => i.status === "Completed").map((interview) => (
                                <div key={interview.id} className="p-6 flex items-center justify-between gap-4">
                                    <div className="flex items-center gap-4 opacity-70">
                                        <img src={interview.avatar} alt={interview.candidate} className="h-10 w-10 rounded-full grayscale" />
                                        <div>
                                            <h4 className="font-medium text-slate-900 dark:text-white">{interview.candidate}</h4>
                                            <p className="text-sm text-slate-500">{interview.role}</p>
                                        </div>
                                    </div>
                                    <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                                        Completed
                                    </span>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>

                {/* Quick Stats / Sidebar */}
                <div className="space-y-6">
                    <Card padding="md" className="bg-gradient-to-br from-indigo-600 to-violet-600 text-white border-none">
                        <h3 className="font-bold text-lg mb-1">Weekly Summary</h3>
                        <p className="text-indigo-100 text-sm mb-6">You have a busy week ahead!</p>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
                                <p className="text-2xl font-bold">8</p>
                                <p className="text-xs text-indigo-200">Interviews</p>
                            </div>
                            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
                                <p className="text-2xl font-bold">12h</p>
                                <p className="text-xs text-indigo-200">Total Time</p>
                            </div>
                        </div>
                    </Card>

                    <Card padding="md">
                        <h3 className="font-bold text-slate-900 dark:text-white mb-4">Interview Guide</h3>
                        <div className="space-y-3">
                            <div className="p-3 border border-slate-200 dark:border-slate-700 rounded-lg hover:border-indigo-500 transition-colors cursor-pointer">
                                <div className="flex items-center gap-2 mb-1">
                                    <FileTextIcon className="h-4 w-4 text-indigo-500" />
                                    <span className="font-medium text-sm text-slate-900 dark:text-white">Frontend Evaluation</span>
                                </div>
                                <p className="text-xs text-slate-500">12 questions • Technical</p>
                            </div>
                            <div className="p-3 border border-slate-200 dark:border-slate-700 rounded-lg hover:border-indigo-500 transition-colors cursor-pointer">
                                <div className="flex items-center gap-2 mb-1">
                                    <FileTextIcon className="h-4 w-4 text-pink-500" />
                                    <span className="font-medium text-sm text-slate-900 dark:text-white">Culture Fit</span>
                                </div>
                                <p className="text-xs text-slate-500">8 questions • Behavioral</p>
                            </div>
                        </div>
                        <Button variant="outline" className="w-full mt-4 text-xs">View All Guides</Button>
                    </Card>
                </div>
            </div>

            {/* Schedule Modal */}
            {isScheduleModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Schedule Interview</h3>
                            <button onClick={() => setIsScheduleModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                        <form onSubmit={handleSchedule} className="p-6 space-y-4">
                            <Input name="candidate" label="Candidate Name" placeholder="e.g. John Doe" required />
                            <Input name="role" label="Role" placeholder="e.g. Frontend Developer" required />
                            <div className="grid grid-cols-2 gap-4">
                                <Input name="date" type="date" label="Date" required />
                                <Input name="time" type="time" label="Time" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Type</label>
                                <select name="type" className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white">
                                    <option>Video Call</option>
                                    <option>On-site</option>
                                    <option>Phone Screen</option>
                                </select>
                            </div>
                            <Input name="meetLink" label="Google Meet Link" placeholder="https://meet.google.com/..." />
                            <div className="pt-4 flex justify-end gap-3">
                                <Button type="button" variant="ghost" onClick={() => setIsScheduleModalOpen(false)}>Cancel</Button>
                                <Button type="submit">Schedule</Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* AI Question Generator Modal */}
            {isQuestionGenOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20">
                            <div className="flex items-center gap-2">
                                <Sparkles className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">AI Question Generator</h3>
                            </div>
                            <button onClick={() => setIsQuestionGenOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        <div className="p-6 flex-1 overflow-y-auto">
                            <div className="flex gap-4 mb-8">
                                <div className="flex-1">
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Select Role / Skill</label>
                                    <select
                                        value={selectedRole}
                                        onChange={(e) => setSelectedRole(e.target.value)}
                                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                    >
                                        <option>Frontend Developer</option>
                                        <option>Product Designer</option>
                                        <option>Marketing Manager</option>
                                    </select>
                                </div>
                                <div className="flex items-end">
                                    <Button onClick={generateQuestions} disabled={isGenerating} className="bg-indigo-600 hover:bg-indigo-500">
                                        {isGenerating ? "Generating..." : "Generate Questions"}
                                    </Button>
                                </div>
                            </div>

                            {generatedQuestions.length > 0 ? (
                                <div className="space-y-4 animate-in slide-in-from-bottom-4 duration-300">
                                    <h4 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                                        <MessageSquare className="h-4 w-4 text-indigo-500" />
                                        Generated Questions
                                    </h4>
                                    {generatedQuestions.map((q, i) => (
                                        <div key={i} className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-100 dark:border-slate-700 group hover:border-indigo-200 dark:hover:border-indigo-800 transition-colors">
                                            <p className="text-slate-700 dark:text-slate-300 text-sm">{q}</p>
                                            <div className="mt-3 flex justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button className="text-xs font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
                                                    <Copy className="h-3 w-3" /> Copy
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-12 text-slate-400">
                                    <Sparkles className="h-12 w-12 mx-auto mb-3 opacity-20" />
                                    <p>Select a role and click generate to get AI-powered interview questions.</p>
                                </div>
                            )}
                        </div>

                        <div className="p-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 flex justify-end">
                            <Button variant="ghost" onClick={() => setIsQuestionGenOpen(false)}>Close</Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

function FileTextIcon({ className }: { className?: string }) {
    return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" x2="8" y1="13" y2="13" />
            <line x1="16" x2="8" y1="17" y2="17" />
            <line x1="10" x2="8" y1="9" y2="9" />
        </svg>
    );
}
