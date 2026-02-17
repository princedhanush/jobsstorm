"use client";

import React from "react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Mail, Phone, MapPin, Send, Building2, UserCircle, Star } from "lucide-react";
import Link from "next/link";

export default function ContactPage() {
    return (
        <div className="min-h-screen pb-20 relative">
            {/* Hero Background - Split Layout */}
            <div className="absolute top-0 left-0 w-full h-[600px] z-0 rounded-b-[3rem] overflow-hidden flex">
                {/* Left Side: Purple Gradient */}
                <div className="w-full md:w-1/2 h-full bg-gradient-to-r from-purple-700 to-purple-900 relative">
                    {/* Decorative circle/overlay if needed to match exact design opacity */}
                    <div className="absolute inset-0 bg-purple-900/10"></div>
                </div>
                {/* Right Side: Image */}
                <div className="hidden md:block w-1/2 h-full relative">
                    <img
                        src="/assets/contact-hero.png"
                        alt="Contact Hero"
                        className="w-full h-full object-cover object-center"
                    />
                    {/* Overlay to blend or darken if text needs to be readable (though text is in card) */}
                    <div className="absolute inset-0 bg-purple-900/10 mix-blend-multiply"></div>
                </div>
            </div>

            {/* Main Content Container - Pulling up to overlap */}
            <div className="container mx-auto px-4 max-w-7xl pt-[300px] pb-24 relative z-10">

                {/* Unified Employers & Job Seekers Card */}
                <div className="bg-white dark:bg-slate-800 rounded-[2.5rem] shadow-2xl p-0 overflow-hidden mb-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 relative">
                        {/* Divider Line */}
                        <div className="hidden md:block absolute top-[10%] bottom-[10%] left-1/2 w-px bg-slate-200 dark:bg-slate-700 -translate-x-1/2" />

                        {/* Employers Section */}
                        <div className="p-10 lg:p-14">
                            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">Employers</h2>
                            <p className="text-slate-600 dark:text-slate-400 mb-10 text-lg leading-relaxed font-medium">
                                Are you an employer looking to hire? Our recruitment consultants connect you with top professionals across industries.
                            </p>

                            <div className="flex flex-wrap gap-4">
                                <button className="px-6 py-3.5 bg-white dark:bg-slate-800 border-2 border-slate-900 dark:border-white text-slate-900 dark:text-white font-bold rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors w-full sm:w-auto">
                                    Recruitment Services
                                </button>
                                <button className="px-6 py-3.5 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-lg transition-colors shadow-lg shadow-purple-500/20 w-full sm:w-auto">
                                    Request a Callback
                                </button>
                            </div>
                        </div>

                        {/* Job Seekers Section */}
                        <div className="p-10 lg:p-14">
                            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">Job seekers</h2>
                            <p className="text-slate-600 dark:text-slate-400 mb-10 text-lg leading-relaxed font-medium">
                                Get started with your job search and take the next step in your career. Creating a profile with us to access one-click apply
                            </p>

                            <div className="flex flex-wrap gap-4">
                                <button className="px-6 py-3.5 bg-white dark:bg-slate-800 border-2 border-slate-900 dark:border-white text-slate-900 dark:text-white font-bold rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors w-full sm:w-auto">
                                    Create Your Profile
                                </button>
                                <button className="px-6 py-3.5 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-lg transition-colors shadow-lg shadow-purple-500/20 w-full sm:w-auto">
                                    Search for Jobs
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Location Cards */}
            <section className="py-16 bg-white dark:bg-slate-900 relative z-10">
                <div className="container mx-auto px-4 max-w-7xl">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[1, 2, 3].map((_, index) => (
                            <div key={index} className="bg-[#EFDEFF] dark:bg-slate-800 p-8 rounded-xl relative overflow-hidden transition-transform hover:-translate-y-1 duration-300">
                                <div className="absolute top-6 right-6 text-purple-600 opacity-60">
                                    <Building2 className="h-10 w-10 stroke-1" />
                                </div>
                                <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">India</h3>
                                <div className="space-y-4">
                                    <div className="flex items-start gap-4">
                                        <MapPin className="h-5 w-5 text-purple-700 shrink-0 mt-1" />
                                        <span className="text-slate-900 dark:text-slate-200 font-medium">Bangalore, India</span>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <Phone className="h-5 w-5 text-purple-700 shrink-0" />
                                        <span className="text-slate-900 dark:text-slate-200 font-medium">+91 7092099156</span>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <Mail className="h-5 w-5 text-purple-700 shrink-0" />
                                        <span className="text-slate-900 dark:text-slate-200 font-medium">info@jobsstorm.com</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-16 bg-white dark:bg-slate-900 relative z-10">
                <div className="container mx-auto px-4 max-w-7xl text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4 flex items-center justify-center gap-3">
                        Google Review Wall of Love <span className="text-slate-900 dark:text-white">♥</span>
                    </h2>
                    <p className="text-slate-500 mb-16">A heartfelt collection testimonials, and appreciation from our amazing community.</p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                        {[1, 2, 3].map((_, index) => (
                            <div key={index} className="bg-white dark:bg-slate-800 p-8 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="h-12 w-12 rounded-full bg-slate-200 overflow-hidden">
                                            <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=Felix${index}`} alt="User" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900 dark:text-white text-base">Daniel Thompson</h4>
                                            <p className="text-xs text-slate-500">October 5, 2023</p>
                                        </div>
                                    </div>
                                    <div className="h-6 w-6">
                                        {/* Google G Logo Placeholder */}
                                        <span className="font-bold text-blue-500 text-lg">G</span>
                                    </div>
                                </div>
                                <div className="flex mb-4">
                                    {[1, 2, 3, 4, 5].map((s) => (
                                        <Star key={s} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                                    ))}
                                </div>
                                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                                    Amazing service! They paid attention to every detail and delivered ahead of schedule. The only issue was a minor bug in the software, but they fixed it quickly. I appreciate their dedication!
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Form Section */}
            <section className="py-16 bg-white dark:bg-slate-900 relative z-10">
                <div className="container mx-auto px-4 max-w-7xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                        <div>
                            <span className="text-blue-500 font-medium mb-2 block">Who we are</span>
                            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
                                We care about customer services
                            </h2>
                            <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed mb-8">
                                Want to chat? We'd love to hear from you! Get in touch with our Customer Success Team to inquire about speaking events, advertising rates, or just say hello.
                            </p>
                            <button className="px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-lg transition-colors shadow-lg shadow-purple-500/20">
                                Email Support
                            </button>
                        </div>

                        <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">Get in Touch</h3>
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <Input label="Name" placeholder="Name" />
                                    <Input label="Email" placeholder="Email" type="email" />
                                </div>
                                <Input label="Subjects" placeholder="Subjects" />
                                <div className="space-y-1.5">
                                    <textarea
                                        rows={6}
                                        className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white resize-none"
                                        placeholder="Message"
                                    />
                                </div>
                                <button className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-lg transition-colors shadow-lg shadow-purple-500/20 flex items-center justify-center gap-2">
                                    Send Message <Send className="h-4 w-4" />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

