"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Mail, Lock, ArrowRight, ShieldCheck } from "lucide-react";

export default function AdminLoginPage() {
    const { login } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate network delay
        setTimeout(() => {
            login("admin", email || "admin@jobsstorm.com");
            setIsLoading(false);
        }, 1000);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-950 p-4 relative overflow-hidden">
            {/* Background Elements - Darker/Redder for Admin vibe or just consistent */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-red-500/10 blur-[100px] animate-pulse-soft"></div>
                <div className="absolute bottom-[10%] right-[10%] w-[40%] h-[40%] rounded-full bg-orange-500/10 blur-[100px] animate-pulse-soft" style={{ animationDelay: "1s" }}></div>
            </div>

            <div className="w-full max-w-md relative z-10">
                <div className="text-center mb-8">
                    <Link href="/" className="inline-block mb-6 group">
                        <span className="text-2xl font-bold tracking-tight text-white">Jobs<span className="text-red-500">Storm</span></span>
                    </Link>
                    <div className="flex items-center justify-center gap-2 mb-2">
                        <ShieldCheck className="h-6 w-6 text-red-500" />
                        <h1 className="text-2xl font-bold text-white">Admin Portal</h1>
                    </div>
                    <p className="text-slate-400 mt-2">Secure access for administrators only</p>
                </div>

                <Card className="backdrop-blur-xl bg-slate-900/80 border-slate-800/50 shadow-xl">
                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="space-y-4">
                            <Input
                                label="Admin Email"
                                type="email"
                                placeholder="admin@jobsstorm.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                icon={<Mail className="h-4 w-4" />}
                                required
                                className="bg-slate-950/50 border-slate-800 text-white placeholder:text-slate-600 focus:border-red-500/50 focus:ring-red-500/20"
                            />
                            <div className="space-y-1">
                                <Input
                                    label="Password"
                                    type="password"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    icon={<Lock className="h-4 w-4" />}
                                    required
                                    className="bg-slate-950/50 border-slate-800 text-white placeholder:text-slate-600 focus:border-red-500/50 focus:ring-red-500/20"
                                />
                            </div>
                        </div>

                        <Button
                            type="submit"
                            isLoading={isLoading}
                            className="w-full bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-900/20 border-0"
                        >
                            Access Dashboard <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </form>
                </Card>

                <p className="text-center mt-6 text-sm text-slate-500">
                    Not an admin?{" "}
                    <Link href="/login" className="font-medium text-red-500 hover:text-red-400 transition-colors">
                        Return to main login
                    </Link>
                </p>
            </div>
        </div>
    );
}
