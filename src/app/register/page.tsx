"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { useAuth, UserRole } from "@/context/AuthContext";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Mail, Lock, ArrowRight, Briefcase, User, UserPlus } from "lucide-react";

function RegisterForm() {
    const { login, user } = useAuth();
    const searchParams = useSearchParams();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState<UserRole>("candidate");
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const type = searchParams.get("type");
        if (type === "company") setRole("company");
        else if (type === "candidate") setRole("candidate");
    }, [searchParams]);

    // Redirect if already logged in
    useEffect(() => {
        if (user) {
            if (user.role === "candidate") router.push("/candidate/dashboard");
            else if (user.role === "company") router.push("/company/dashboard");
            else if (user.role === "admin") router.push("/admin/dashboard");
        }
    }, [user, router]);

    const handleRegister = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate network delay
        setTimeout(() => {
            login(role, email, name);
            setIsLoading(false);
        }, 1000);
    };

    return (
        <Card className="backdrop-blur-xl bg-white/80 dark:bg-slate-900/80 border-slate-200/50 dark:border-slate-800/50 shadow-xl">
            <form onSubmit={handleRegister} className="space-y-6">
                {/* Role Selection */}
                <div className="grid grid-cols-2 gap-4">
                    <button
                        type="button"
                        onClick={() => setRole("candidate")}
                        className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all duration-200 ${role === "candidate"
                            ? "border-indigo-600 bg-indigo-50 text-indigo-600"
                            : "border-slate-200 hover:border-indigo-200 text-slate-500"
                            }`}
                    >
                        <div className={`p-2 rounded-full mb-2 ${role === "candidate" ? "bg-indigo-100" : "bg-slate-100"}`}>
                            <User className={`h-5 w-5 ${role === "candidate" ? "text-indigo-600" : "text-slate-500"}`} />
                        </div>
                        <span className="text-sm font-semibold">Candidate</span>
                    </button>

                    <button
                        type="button"
                        onClick={() => setRole("company")}
                        className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all duration-200 ${role === "company"
                            ? "border-pink-600 bg-pink-50 text-pink-600"
                            : "border-slate-200 hover:border-pink-200 text-slate-500"
                            }`}
                    >
                        <div className={`p-2 rounded-full mb-2 ${role === "company" ? "bg-pink-100" : "bg-slate-100"}`}>
                            <Briefcase className={`h-5 w-5 ${role === "company" ? "text-pink-600" : "text-slate-500"}`} />
                        </div>
                        <span className="text-sm font-semibold">Company</span>
                    </button>
                </div>

                <div className="space-y-4">
                    <Input
                        label="Full Name"
                        type="text"
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        icon={<UserPlus className="h-4 w-4" />}
                        required
                    />
                    <Input
                        label="Email address"
                        type="email"
                        placeholder="name@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        icon={<Mail className="h-4 w-4" />}
                        required
                    />
                    <Input
                        label="Password"
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        icon={<Lock className="h-4 w-4" />}
                        required
                    />
                </div>

                <Button
                    type="submit"
                    isLoading={isLoading}
                    className="w-full"
                >
                    Create Account <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            </form>
        </Card>
    );
}

export default function RegisterPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-4 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[10%] -right-[10%] w-[50%] h-[50%] rounded-full bg-indigo-500/20 blur-[100px] animate-pulse-soft"></div>
                <div className="absolute -bottom-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-pink-500/20 blur-[100px] animate-pulse-soft" style={{ animationDelay: "1s" }}></div>
            </div>

            <div className="w-full max-w-md relative z-10">
                <div className="text-center mb-8">
                    <Link href="/" className="inline-block mb-6 group">
                        <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Jobs<span className="text-indigo-600">Storm</span></span>
                    </Link>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Create an account</h1>
                    <p className="text-slate-600 dark:text-slate-400 mt-2">Join thousands of professionals today</p>
                </div>

                <Suspense fallback={<div>Loading...</div>}>
                    <RegisterForm />
                </Suspense>

                <p className="text-center mt-6 text-sm text-slate-600 dark:text-slate-400">
                    Already have an account?{" "}
                    <Link href="/login" className="font-medium text-indigo-600 hover:text-indigo-700 transition-colors">
                        Sign in instead
                    </Link>
                </p>
            </div>
        </div>
    );
}
