"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Building, MapPin, Globe, Users, Save, Upload, Linkedin, Twitter, Facebook } from "lucide-react";

export default function CompanyProfile() {
    const [isLoading, setIsLoading] = useState(false);

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setTimeout(() => setIsLoading(false), 1000);
    };

    return (
        <div className="p-6 lg:p-8 max-w-5xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Company Profile</h1>
                    <p className="text-slate-500 dark:text-slate-400">Manage your company's brand and public information.</p>
                </div>
                <button
                    onClick={handleSave}
                    disabled={isLoading}
                    className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg font-medium transition-colors disabled:opacity-70"
                >
                    {isLoading ? (
                        <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    ) : (
                        <Save className="h-4 w-4" />
                    )}
                    Save Changes
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Logo & Cover */}
                <div className="space-y-6">
                    <Card padding="md" className="text-center">
                        <div className="relative inline-block mb-4 group">
                            <div className="h-32 w-32 rounded-xl overflow-hidden border-4 border-slate-100 dark:border-slate-800 mx-auto bg-white">
                                <img
                                    src="https://ui-avatars.com/api/?name=TechCorp&background=random"
                                    alt="Company Logo"
                                    className="h-full w-full object-cover"
                                />
                            </div>
                            <button className="absolute bottom-0 right-0 p-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-500 transition-colors shadow-lg">
                                <Upload className="h-4 w-4" />
                            </button>
                        </div>
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white">TechCorp Inc.</h2>
                        <p className="text-slate-500 dark:text-slate-400">Internet & Technology</p>

                        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 text-left space-y-3">
                            <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                                <MapPin className="h-4 w-4 text-slate-400" />
                                San Francisco, CA
                            </div>
                            <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                                <Globe className="h-4 w-4 text-slate-400" />
                                techcorp.com
                            </div>
                            <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                                <Users className="h-4 w-4 text-slate-400" />
                                500-1000 employees
                            </div>
                        </div>
                    </Card>

                    <Card padding="md">
                        <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Cover Image</h3>
                        <div className="aspect-video rounded-lg bg-slate-100 dark:bg-slate-800 border-2 border-dashed border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center cursor-pointer hover:border-indigo-500 dark:hover:border-indigo-500 transition-colors">
                            <Upload className="h-8 w-8 text-slate-400 mb-2" />
                            <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Upload Cover</p>
                            <p className="text-xs text-slate-400 mt-1">1200x400px recommended</p>
                        </div>
                    </Card>
                </div>

                {/* Right Column: Edit Form */}
                <div className="lg:col-span-2 space-y-6">
                    <Card padding="lg">
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Company Details</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input label="Company Name" defaultValue="TechCorp Inc." icon={<Building className="h-4 w-4" />} />
                            <div className="space-y-1.5">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Industry</label>
                                <select className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white">
                                    <option>Internet & Technology</option>
                                    <option>Finance</option>
                                    <option>Healthcare</option>
                                    <option>Education</option>
                                </select>
                            </div>
                            <Input label="Website" defaultValue="https://techcorp.com" icon={<Globe className="h-4 w-4" />} />
                            <div className="space-y-1.5">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Company Size</label>
                                <select className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white">
                                    <option>1-10</option>
                                    <option>11-50</option>
                                    <option>51-200</option>
                                    <option>201-500</option>
                                    <option>500-1000</option>
                                    <option>1000+</option>
                                </select>
                            </div>
                            <Input label="Headquarters" defaultValue="San Francisco, CA" icon={<MapPin className="h-4 w-4" />} />
                            <Input label="Founded Year" defaultValue="2015" icon={<Building className="h-4 w-4" />} />
                        </div>

                        <div className="mt-6">
                            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">About Company</label>
                            <textarea
                                rows={4}
                                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-indigo-500"
                                defaultValue="TechCorp is a leading technology company dedicated to building innovative solutions for the modern web. We believe in open source, community, and pushing the boundaries of what's possible."
                            />
                        </div>
                    </Card>

                    <Card padding="lg">
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Social Media</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input label="LinkedIn" defaultValue="linkedin.com/company/techcorp" icon={<Linkedin className="h-4 w-4" />} />
                            <Input label="Twitter" defaultValue="twitter.com/techcorp" icon={<Twitter className="h-4 w-4" />} />
                            <Input label="Facebook" defaultValue="facebook.com/techcorp" icon={<Facebook className="h-4 w-4" />} />
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
