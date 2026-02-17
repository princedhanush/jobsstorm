"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { User, Shield, Bell, Save, Eye, EyeOff } from "lucide-react";

export default function CandidateSettings() {
    const [activeTab, setActiveTab] = useState("account");
    const [isLoading, setIsLoading] = useState(false);

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setTimeout(() => setIsLoading(false), 1000);
    };

    return (
        <div className="p-6 lg:p-8 max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Settings</h1>
                <p className="text-slate-500 dark:text-slate-400">Manage your account and privacy preferences.</p>
            </div>

            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar Navigation */}
                <div className="w-full md:w-64 space-y-2">
                    {[
                        { id: "account", label: "Account Details", icon: User },
                        { id: "privacy", label: "Privacy & Visibility", icon: Shield },
                        { id: "notifications", label: "Notifications", icon: Bell },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === tab.id
                                    ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400"
                                    : "text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800"
                                }`}
                        >
                            <tab.icon className="h-4 w-4" />
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Main Content */}
                <div className="flex-1">
                    <form onSubmit={handleSave}>
                        {activeTab === "account" && (
                            <div className="space-y-6">
                                <Card padding="lg">
                                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Personal Information</h3>
                                    <div className="space-y-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <Input label="First Name" defaultValue="John" />
                                            <Input label="Last Name" defaultValue="Doe" />
                                        </div>
                                        <Input label="Email Address" defaultValue="john.doe@example.com" type="email" />
                                        <Input label="Phone Number" defaultValue="+1 (555) 000-0000" />
                                        <Input label="Location" defaultValue="New York, NY" />
                                    </div>
                                </Card>
                            </div>
                        )}

                        {activeTab === "privacy" && (
                            <div className="space-y-6">
                                <Card padding="lg">
                                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Profile Visibility</h3>
                                    <div className="space-y-6">
                                        <div className="flex items-center justify-between p-4 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-900/50">
                                            <div className="flex items-center gap-4">
                                                <div className="p-3 bg-white dark:bg-slate-800 rounded-lg shadow-sm">
                                                    <Eye className="h-6 w-6 text-indigo-600" />
                                                </div>
                                                <div>
                                                    <h4 className="font-medium text-slate-900 dark:text-white">Public Profile</h4>
                                                    <p className="text-sm text-slate-500 dark:text-slate-400">Allow recruiters to find you in search results.</p>
                                                </div>
                                            </div>
                                            <label className="relative inline-flex items-center cursor-pointer">
                                                <input type="checkbox" className="sr-only peer" defaultChecked />
                                                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-indigo-600"></div>
                                            </label>
                                        </div>

                                        <div className="flex items-center justify-between p-4 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-900/50">
                                            <div className="flex items-center gap-4">
                                                <div className="p-3 bg-white dark:bg-slate-800 rounded-lg shadow-sm">
                                                    <EyeOff className="h-6 w-6 text-slate-600" />
                                                </div>
                                                <div>
                                                    <h4 className="font-medium text-slate-900 dark:text-white">Hide Resume</h4>
                                                    <p className="text-sm text-slate-500 dark:text-slate-400">Keep your resume private even if profile is public.</p>
                                                </div>
                                            </div>
                                            <label className="relative inline-flex items-center cursor-pointer">
                                                <input type="checkbox" className="sr-only peer" />
                                                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-indigo-600"></div>
                                            </label>
                                        </div>
                                    </div>
                                </Card>
                            </div>
                        )}

                        {activeTab === "notifications" && (
                            <div className="space-y-6">
                                <Card padding="lg">
                                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Email Preferences</h3>
                                    <div className="space-y-4">
                                        {[
                                            { label: "Job Alerts", desc: "Get notified when new jobs match your profile." },
                                            { label: "Application Updates", desc: "Status changes on your applications." },
                                            { label: "Marketing Emails", desc: "News, tips, and promotions." },
                                        ].map((item, i) => (
                                            <div key={i} className="flex items-center justify-between py-3 border-b border-slate-100 dark:border-slate-800 last:border-0">
                                                <div>
                                                    <p className="font-medium text-slate-900 dark:text-white">{item.label}</p>
                                                    <p className="text-sm text-slate-500 dark:text-slate-400">{item.desc}</p>
                                                </div>
                                                <label className="relative inline-flex items-center cursor-pointer">
                                                    <input type="checkbox" className="sr-only peer" defaultChecked={i !== 2} />
                                                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-indigo-600"></div>
                                                </label>
                                            </div>
                                        ))}
                                    </div>
                                </Card>
                            </div>
                        )}

                        <div className="mt-6 flex justify-end">
                            <Button type="submit" disabled={isLoading} className="min-w-[120px]">
                                {isLoading ? (
                                    <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                ) : (
                                    <>
                                        <Save className="h-4 w-4 mr-2" />
                                        Save Changes
                                    </>
                                )}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
