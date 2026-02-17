"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { User, Building, Bell, Lock, Save, Upload } from "lucide-react";

export default function CompanySettings() {
    const [activeTab, setActiveTab] = useState("profile");
    const [isLoading, setIsLoading] = useState(false);

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setTimeout(() => setIsLoading(false), 1000);
    };

    return (
        <div className="p-6 lg:p-8 max-w-5xl mx-auto">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Settings</h1>
                <p className="text-slate-500 dark:text-slate-400">Manage your company profile and account preferences.</p>
            </div>

            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar Navigation */}
                <div className="w-full md:w-64 space-y-2">
                    {[
                        { id: "profile", label: "Company Profile", icon: Building },
                        { id: "account", label: "Account & Security", icon: Lock },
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
                        {activeTab === "profile" && (
                            <div className="space-y-6">
                                <Card padding="lg">
                                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Company Information</h3>
                                    <div className="space-y-6">
                                        <div className="flex items-center gap-6">
                                            <div className="h-24 w-24 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center border border-slate-200 dark:border-slate-700">
                                                <Building className="h-10 w-10 text-slate-400" />
                                            </div>
                                            <div>
                                                <Button variant="secondary" size="sm" className="mb-2">
                                                    <Upload className="h-4 w-4 mr-2" />
                                                    Upload Logo
                                                </Button>
                                                <p className="text-xs text-slate-500">Recommended size: 400x400px</p>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <Input label="Company Name" defaultValue="Acme Corp" />
                                            <Input label="Website" defaultValue="https://acme.com" />
                                        </div>

                                        <div className="space-y-1.5">
                                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Description</label>
                                            <textarea
                                                rows={4}
                                                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                                defaultValue="We are building the future of..."
                                            />
                                        </div>
                                    </div>
                                </Card>
                            </div>
                        )}

                        {activeTab === "account" && (
                            <div className="space-y-6">
                                <Card padding="lg">
                                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Account Details</h3>
                                    <div className="space-y-6">
                                        <Input label="Email Address" defaultValue="admin@acme.com" type="email" />

                                        <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
                                            <h4 className="text-sm font-medium text-slate-900 dark:text-white mb-4">Change Password</h4>
                                            <div className="space-y-4">
                                                <Input label="Current Password" type="password" />
                                                <Input label="New Password" type="password" />
                                                <Input label="Confirm New Password" type="password" />
                                            </div>
                                        </div>
                                    </div>
                                </Card>
                            </div>
                        )}

                        {activeTab === "notifications" && (
                            <div className="space-y-6">
                                <Card padding="lg">
                                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Notification Preferences</h3>
                                    <div className="space-y-6">
                                        {[
                                            { label: "New Application Received", desc: "Get notified when a candidate applies." },
                                            { label: "Interview Reminders", desc: "Receive reminders 1 hour before interviews." },
                                            { label: "Weekly Report", desc: "Summary of your hiring pipeline activity." },
                                        ].map((item, i) => (
                                            <div key={i} className="flex items-center justify-between py-3 border-b border-slate-100 dark:border-slate-800 last:border-0">
                                                <div>
                                                    <p className="font-medium text-slate-900 dark:text-white">{item.label}</p>
                                                    <p className="text-sm text-slate-500 dark:text-slate-400">{item.desc}</p>
                                                </div>
                                                <label className="relative inline-flex items-center cursor-pointer">
                                                    <input type="checkbox" className="sr-only peer" defaultChecked />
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
