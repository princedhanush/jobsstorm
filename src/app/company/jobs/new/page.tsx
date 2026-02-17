"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Briefcase, MapPin, DollarSign, Clock, List, CheckCircle, ArrowRight } from "lucide-react";
import { useJobs } from "@/context/JobContext";
import { useAuth } from "@/context/AuthContext";

export default function PostJob() {
    const router = useRouter();
    const { addJob } = useJobs();
    const { user } = useAuth();
    const [isLoading, setIsLoading] = useState(false);

    const [formData, setFormData] = useState({
        title: "",
        location: "",
        type: "Full-time",
        minSalary: "",
        maxSalary: "",
        description: "",
        requirements: "",
        benefits: "",
        remotePolicy: "On-site",
        experienceLevel: "Mid Level",
        region: "India" // Default region
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handlePostJob = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        addJob({
            title: formData.title,
            company: user?.name || "Company Name",
            companyId: user?.id || "comp_new",
            location: formData.location,
            type: formData.type as any,
            salary: `${formData.minSalary} - ${formData.maxSalary}`,
            description: formData.description,
            requirements: formData.requirements.split("\n").filter(line => line.trim() !== ""),
            benefits: formData.benefits.split("\n").filter(line => line.trim() !== ""),
            tags: [formData.remotePolicy, formData.experienceLevel],
            logo: user?.avatar || `https://ui-avatars.com/api/?name=${user?.name || "Company"}&background=random`,
            region: formData.region as any
        });

        setIsLoading(false);
        router.push("/company/dashboard");
    };

    return (
        <div className="p-6 lg:p-8 max-w-4xl mx-auto space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Post a New Job</h1>
                <p className="text-slate-500 dark:text-slate-400">Reach thousands of qualified candidates.</p>
            </div>

            <form onSubmit={handlePostJob} className="space-y-8">
                <Card padding="lg">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Job Details</h3>
                    <div className="space-y-6">
                        <Input
                            name="title"
                            label="Job Title"
                            placeholder="e.g. Senior Frontend Developer"
                            icon={<Briefcase className="h-4 w-4" />}
                            required
                            value={formData.title}
                            onChange={handleChange}
                        />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-1.5">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Job Type</label>
                                <select
                                    name="type"
                                    value={formData.type}
                                    onChange={handleChange}
                                    className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                >
                                    <option>Full-time</option>
                                    <option>Part-time</option>
                                    <option>Contract</option>
                                    <option>Internship</option>
                                </select>
                            </div>
                            <div className="space-y-1.5">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Experience Level</label>
                                <select
                                    name="experienceLevel"
                                    value={formData.experienceLevel}
                                    onChange={handleChange}
                                    className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                >
                                    <option>Entry Level</option>
                                    <option>Mid Level</option>
                                    <option>Senior Level</option>
                                    <option>Director</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input
                                name="location"
                                label="Location"
                                placeholder="e.g. San Francisco, CA"
                                icon={<MapPin className="h-4 w-4" />}
                                required
                                value={formData.location}
                                onChange={handleChange}
                            />
                            <div className="space-y-1.5">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Remote Policy</label>
                                <select
                                    name="remotePolicy"
                                    value={formData.remotePolicy}
                                    onChange={handleChange}
                                    className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                >
                                    <option>On-site</option>
                                    <option>Remote</option>
                                    <option>Hybrid</option>
                                </select>
                            </div>
                            <div className="space-y-1.5">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Job Region</label>
                                <select
                                    name="region"
                                    value={formData.region}
                                    onChange={handleChange}
                                    className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                >
                                    <option>India</option>
                                    <option>Middle East</option>
                                    <option>Europe</option>
                                    <option>Asia</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input
                                name="minSalary"
                                label="Minimum Salary"
                                placeholder="e.g. ₹10,00,000"
                                icon={<DollarSign className="h-4 w-4" />}
                                value={formData.minSalary}
                                onChange={handleChange}
                            />
                            <Input
                                name="maxSalary"
                                label="Maximum Salary"
                                placeholder="e.g. ₹15,00,000"
                                icon={<DollarSign className="h-4 w-4" />}
                                value={formData.maxSalary}
                                onChange={handleChange}
                            />
                        </div>
                    </div>
                </Card>

                <Card padding="lg">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Description & Requirements</h3>
                    <div className="space-y-6">
                        <div className="space-y-1.5">
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Job Description</label>
                            <textarea
                                name="description"
                                rows={6}
                                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                placeholder="Describe the role and responsibilities..."
                                value={formData.description}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Requirements (One per line)</label>
                            <textarea
                                name="requirements"
                                rows={6}
                                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                placeholder="List the required skills and qualifications..."
                                value={formData.requirements}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Benefits (One per line)</label>
                            <textarea
                                name="benefits"
                                rows={4}
                                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                placeholder="List the perks and benefits..."
                                value={formData.benefits}
                                onChange={handleChange}
                            />
                        </div>
                    </div>
                </Card>

                <div className="flex justify-end gap-4">
                    <button type="button" className="px-6 py-2.5 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                        Save Draft
                    </button>
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 rounded-lg font-medium transition-colors shadow-lg shadow-indigo-500/20 disabled:opacity-70"
                    >
                        {isLoading ? (
                            <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        ) : (
                            <>
                                Post Job <ArrowRight className="h-4 w-4" />
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
}
