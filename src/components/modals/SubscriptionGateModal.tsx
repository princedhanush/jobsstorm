"use client";

import React from "react";
import { Link } from "lucide-react"; // Using Link icon as placeholder, but actual nav is via next/link
import { useRouter } from "next/navigation";
import { X, Crown } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

interface SubscriptionGateModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function SubscriptionGateModal({ isOpen, onClose }: SubscriptionGateModalProps) {
    const router = useRouter();
    const { user } = useAuth();

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-md shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden animate-in zoom-in-95 duration-200">
                {/* Header with gradient */}
                <div className="bg-gradient-to-r from-amber-500 to-orange-600 p-6 text-white relative">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors"
                    >
                        <X size={24} />
                    </button>
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-white/20 rounded-lg backdrop-blur-md">
                            <Crown size={24} className="text-white" />
                        </div>
                        <h2 className="text-xl font-bold">Premium Access Required</h2>
                    </div>
                    <p className="text-amber-100 text-sm">
                        This job is located in a premium region.
                    </p>
                </div>

                {/* Content */}
                <div className="p-6">
                    <div className="mb-6 text-slate-600 dark:text-slate-300">
                        <p className="mb-4">
                            Jobs in <strong>Middle East, Europe, and Asia</strong> are exclusive to our premium members.
                        </p>
                        <p className="text-sm bg-slate-50 dark:bg-slate-800 p-4 rounded-lg border border-slate-100 dark:border-slate-700">
                            Upgrade to <strong>JobsStorm Premium</strong> to unlock unlimited applications to international opportunities, priority support, and more.
                        </p>
                    </div>

                    <div className="flex flex-col gap-3">
                        <button
                            onClick={() => {
                                onClose();
                                if (!user) {
                                    router.push("/register");
                                } else {
                                    router.push("/candidate/subscription");
                                }
                            }}
                            className="w-full py-3 px-4 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold rounded-xl shadow-lg shadow-orange-500/20 transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2"
                        >
                            <Crown size={18} />
                            {user ? "Upgrade to Premium" : "Sign Up to Upgrade"}
                        </button>
                        <button
                            onClick={onClose}
                            className="w-full py-3 px-4 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                        >
                            Maybe Later
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
