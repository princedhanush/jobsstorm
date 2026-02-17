"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { CheckCircle, Clock, ShieldCheck, Zap, MousePointerClick, FileText } from "lucide-react";

export default function CandidateLandingPage() {
    const { user, requestSubscription } = useAuth();
    const router = useRouter();

    const handleRequest = (plan: "6m" | "1y") => {
        if (!user) {
            router.push("/register?type=candidate");
            return;
        }
        requestSubscription(plan);
    };

    const getButtonState = (plan: "6m" | "1y") => {
        if (!user) {
            return (
                <button
                    onClick={() => router.push("/register?type=candidate")}
                    className="w-full py-3 rounded-xl bg-surface border border-border font-medium hover:bg-primary hover:text-white hover:border-primary transition-all"
                >
                    Get Started
                </button>
            );
        }

        if (user.subscriptionStatus === "active") {
            if (user.plan === plan) {
                return (
                    <button disabled className="w-full py-3 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200 font-medium flex items-center justify-center gap-2 cursor-default">
                        <CheckCircle className="h-4 w-4" /> Current Plan
                    </button>
                );
            }
            return (
                <button disabled className="w-full py-3 rounded-xl bg-slate-100 text-slate-400 border border-slate-200 font-medium cursor-not-allowed">
                    Active Subscription
                </button>
            );
        }

        if (user.subscriptionStatus === "pending") {
            if (user.plan === plan) {
                return (
                    <button disabled className="w-full py-3 rounded-xl bg-amber-50 text-amber-600 border border-amber-200 font-medium flex items-center justify-center gap-2 cursor-not-allowed">
                        <Clock className="h-4 w-4" /> Request Pending
                    </button>
                );
            } else {
                return (
                    <button disabled className="w-full py-3 rounded-xl bg-slate-100 text-slate-400 border border-slate-200 font-medium cursor-not-allowed">
                        Another Request Pending
                    </button>
                );
            }
        }

        // Default: Request Access
        const isPrimary = plan === "1y";
        return (
            <button
                onClick={() => handleRequest(plan)}
                className={`w-full py-3 rounded-xl font-medium transition-all ${isPrimary
                    ? "bg-primary text-white hover:bg-primary-dark shadow-lg shadow-primary/20"
                    : "bg-surface border border-border hover:bg-primary hover:text-white hover:border-primary"
                    }`}
            >
                Request Access
            </button>
        );
    };

    return (
        <div className="min-h-screen bg-background text-foreground overflow-hidden">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
                    <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-[100px] animate-pulse-soft" />
                    <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-[100px] animate-pulse-soft" style={{ animationDelay: "1s" }} />
                </div>

                <div className="container relative z-10 text-center">
                    <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 backdrop-blur-sm">
                        <span className="text-sm font-medium text-primary">
                            🚀 Launch Your Career Today
                        </span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">
                        Find the Job That <br />
                        <span className="text-gradient">Fits Your Life</span>
                    </h1>

                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
                        Connect with top employers and discover opportunities that match your skills and aspirations. Your dream career is just a click away.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            href="/register?type=candidate"
                            className="px-8 py-4 rounded-full bg-primary text-white font-semibold hover:bg-primary-dark transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-1"
                        >
                            Get Started for Free
                        </Link>
                        <Link
                            href="/login"
                            className="px-8 py-4 rounded-full bg-white border border-border text-foreground font-semibold hover:bg-surface transition-all hover:-translate-y-1"
                        >
                            Already have an account?
                        </Link>
                    </div>
                </div>
            </section>

            {/* Job Seeker Expectations Section (Value Prop) */}
            <section className="py-24 bg-surface/50">
                <div className="container">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">What You Expect, We Deliver</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            We know what matters to you. JobsStorm is built to solve the real frustrations of job hunting.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            {
                                title: "100% Verified Jobs",
                                description: "No more scams or fake listings. Every company is vetted.",
                                icon: ShieldCheck,
                                color: "text-emerald-500",
                                bg: "bg-emerald-50"
                            },
                            {
                                title: "Get Hired Fast",
                                description: "Our candidates get hired 3x faster than the industry average.",
                                icon: Zap,
                                color: "text-amber-500",
                                bg: "bg-amber-50"
                            },
                            {
                                title: "1-Click Apply",
                                description: "Save time. Apply to multiple jobs instantly with your profile.",
                                icon: MousePointerClick,
                                color: "text-blue-500",
                                bg: "bg-blue-50"
                            },
                            {
                                title: "AI Resume Review",
                                description: "Get instant feedback to optimize your CV for ATS systems.",
                                icon: FileText,
                                color: "text-purple-500",
                                bg: "bg-purple-50"
                            },
                        ].map((feature, index) => (
                            <div key={index} className="bg-white p-8 rounded-2xl border border-slate-100 hover:shadow-xl transition-all hover:-translate-y-1 group">
                                <div className={`w-14 h-14 rounded-xl ${feature.bg} ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                                    <feature.icon className="w-7 h-7" />
                                </div>
                                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                                <p className="text-muted-foreground leading-relaxed text-sm">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section className="py-24 relative overflow-hidden bg-white">
                <div className="container relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Invest in your career with our premium access plans.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {/* 6 Months Access */}
                        <div className="p-8 rounded-3xl border border-slate-200 bg-white hover:shadow-xl transition-all relative overflow-hidden group">
                            <h3 className="text-2xl font-bold mb-2 text-slate-900">6 Months Access</h3>
                            <div className="flex items-baseline gap-1 mb-6">
                                <span className="text-4xl font-bold text-slate-900">₹15,000</span>
                                <span className="text-muted-foreground text-sm font-medium">+ GST</span>
                            </div>

                            <ul className="space-y-4 mb-8">
                                {[
                                    "Unlimited Job Applications",
                                    "Featured Profile Badge",
                                    "Priority Support",
                                    "Resume Review",
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3">
                                        <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs shrink-0">✓</div>
                                        <span className="text-slate-600 font-medium">{item}</span>
                                    </li>
                                ))}
                            </ul>

                            {getButtonState("6m")}
                        </div>

                        {/* 1 Year Access */}
                        <div className="p-8 rounded-3xl border-2 border-primary bg-white shadow-xl shadow-primary/10 relative overflow-hidden transform md:-translate-y-4">
                            <div className="absolute top-4 right-4 text-xs font-bold uppercase tracking-wider text-slate-900">
                                BEST VALUE
                            </div>

                            <h3 className="text-2xl font-bold mb-2 text-slate-900">1 Year Access</h3>
                            <div className="flex items-baseline gap-1 mb-6">
                                <span className="text-4xl font-bold text-slate-900">₹30,000</span>
                                <span className="text-muted-foreground text-sm font-medium">+ GST</span>
                            </div>

                            <ul className="space-y-4 mb-8">
                                {[
                                    "All 6-Month Features",
                                    "Direct Recruiter Messaging",
                                    "Profile Highlight in Search",
                                    "Career Coaching Session",
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3">
                                        <div className="w-5 h-5 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs shrink-0">✓</div>
                                        <span className="text-slate-600 font-medium">{item}</span>
                                    </li>
                                ))}
                            </ul>

                            {getButtonState("1y")}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
