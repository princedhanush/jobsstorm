"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { useAuth, UserRole } from "@/context/AuthContext";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Mail, Lock, ArrowRight, Briefcase, User, Shield } from "lucide-react";

function LoginForm() {
    const { login, user } = useAuth();
    const searchParams = useSearchParams();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState<UserRole>("candidate");
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const type = searchParams.get("type");
        if (type === "company") setRole("company");
        else if (type === "candidate") setRole("candidate");
        else if (type === "admin") setRole("admin"); // Allow admin via URL
    }, [searchParams]);

    // Redirect if already logged in
    useEffect(() => {
        if (user) {
            if (user.role === "candidate") router.push("/candidate/dashboard");
            else if (user.role === "company") router.push("/company/dashboard");
            else if (user.role === "admin") router.push("/admin/dashboard");
        }
    }, [user, router]);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate network delay
        setTimeout(() => {
            login(role, email || (role === "candidate" ? "candidate@demo.com" : role === "company" ? "recruiter@demo.com" : "admin@jobsstorm.com"));
            setIsLoading(false);
        }, 1000);
    };

    return (
        <Card className="backdrop-blur-xl bg-white/80 dark:bg-slate-900/80 border-slate-200/50 dark:border-slate-800/50 shadow-xl">
            <form onSubmit={handleLogin} className="space-y-6">
                {/* Role Selection */}
                <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
                    {[
                        { id: "candidate", label: "Candidate", icon: User },
                        { id: "company", label: "Company", icon: Briefcase },
                        // Admin hidden from UI, accessible via ?type=admin
                    ].map((item) => {
                        const Icon = item.icon;
                        const isSelected = role === item.id;
                        return (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => setRole(item.id as UserRole)}
                                className={`flex flex-col items-center justify-center py-2 px-1 rounded-md text-xs font-medium transition-all duration-200 ${isSelected
                                    ? "bg-white dark:bg-slate-700 text-indigo-600 shadow-sm"
                                    : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                                    }`}
                            >
                                <Icon className={`h-4 w-4 mb-1 ${isSelected ? "text-indigo-600" : "text-slate-400"}`} />
                                {item.label}
                            </button>
                        );
                    })}
                </div>

                <div className="space-y-4">
                    <Input
                        label="Email address"
                        type="email"
                        placeholder="name@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        icon={<Mail className="h-4 w-4" />}
                        required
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
                        />
                        <div className="flex justify-end">
                            <Link href="/forgot-password" className="text-xs font-medium text-indigo-600 hover:text-indigo-700">
                                Forgot password?
                            </Link>
                        </div>
                    </div>
                </div>

                <Button
                    type="submit"
                    isLoading={isLoading}
                    className="w-full"
                >
                    Sign In <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            </form>
        </Card>
    );
}

export default function LoginPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-4 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-indigo-500/20 blur-[100px] animate-pulse-soft"></div>
                <div className="absolute top-[40%] -right-[10%] w-[40%] h-[40%] rounded-full bg-pink-500/20 blur-[100px] animate-pulse-soft" style={{ animationDelay: "1s" }}></div>
                <div className="absolute bottom-[10%] left-[20%] w-[30%] h-[30%] rounded-full bg-violet-500/20 blur-[100px] animate-pulse-soft" style={{ animationDelay: "2s" }}></div>
            </div>

            <div className="w-full max-w-md relative z-10">
                <div className="text-center mb-8">
                    <Link href="/" className="inline-block mb-6 group">
                        <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Jobs<span className="text-indigo-600">Storm</span></span>
                    </Link>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Welcome back</h1>
                    <p className="text-slate-600 dark:text-slate-400 mt-2">Sign in to your account to continue</p>
                </div>

                <Suspense fallback={<div>Loading...</div>}>
                    <LoginForm />
                </Suspense>

                <p className="text-center mt-6 text-sm text-slate-600 dark:text-slate-400">
                    Don't have an account?{" "}
                    <Link href="/register" className="font-medium text-indigo-600 hover:text-indigo-700 transition-colors">
                        Create one now
                    </Link>
                </p>
            </div>
        </div>
    );
}
