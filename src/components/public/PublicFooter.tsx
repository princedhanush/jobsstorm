"use client";

import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export default function PublicFooter() {
    return (
        <footer className="bg-[#1E1E2E] text-white pt-16 pb-8 text-sm"> {/* Dark Navy hex from reference approx */}
            <div className="container">
                <div className="grid grid-cols-1 md:grid-cols-5 gap-10 mb-16">

                    {/* Brand */}
                    <div className="md:col-span-2 pr-10">
                        <div className="flex items-center gap-2 mb-6">
                            <img src="/assets/logo.png" alt="JobsStorm" className="h-8 md:h-10 w-auto brightness-0 invert" />
                        </div>
                        <p className="text-[var(--neutral-500)] mb-6 leading-relaxed">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam nulla, pares ne porttitor auctor, erat sapien faucibus lectus, vel tempus dolor augue et lectus.
                        </p>
                        <div className="flex gap-4">
                            <button className="h-8 w-8 rounded border border-[var(--neutral-700)] flex items-center justify-center text-[var(--neutral-500)] hover:border-[var(--primary-500)] hover:text-[var(--primary-500)] transition-all">
                                <Facebook size={14} />
                            </button>
                            <button className="h-8 w-8 rounded border border-[var(--neutral-700)] flex items-center justify-center text-[var(--neutral-500)] hover:border-[var(--primary-500)] hover:text-[var(--primary-500)] transition-all">
                                <Twitter size={14} />
                            </button>
                            <button className="h-8 w-8 rounded border border-[var(--neutral-700)] flex items-center justify-center text-[var(--neutral-500)] hover:border-[var(--primary-500)] hover:text-[var(--primary-500)] transition-all">
                                <Linkedin size={14} />
                            </button>
                            <button className="h-8 w-8 rounded border border-[var(--neutral-700)] flex items-center justify-center text-[var(--neutral-500)] hover:border-[var(--primary-500)] hover:text-[var(--primary-500)] transition-all">
                                <Instagram size={14} />
                            </button>
                        </div>
                    </div>

                    {/* Links 1 */}
                    <div>
                        <h3 className="font-bold mb-6 text-white">Home</h3>
                        <ul className="space-y-3 text-[var(--neutral-500)]">
                            <li>Product</li>
                            <li>Course</li>
                            <li>About us</li>
                            <li>Log in</li>
                        </ul>
                    </div>

                    {/* Links 2 */}
                    <div>
                        <h3 className="font-bold mb-6 text-white">Course</h3>
                        <ul className="space-y-3 text-[var(--neutral-500)]">
                            <li>HTML & CSS</li>
                            <li>Javascript</li>
                            <li>Photographer</li>
                            <li>Design Sools</li>
                        </ul>
                    </div>

                    {/* Links 3 */}
                    <div>
                        <h3 className="font-bold mb-6 text-white">Article</h3>
                        <ul className="space-y-3 text-[var(--neutral-500)]">
                            <li>New</li>
                            <li>Old</li>
                            <li>Trend</li>
                            <li>Popular</li>
                        </ul>
                    </div>

                </div>

                <div className="pt-8 border-t border-[var(--neutral-800)] flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-[var(--neutral-500)]">All copyrights received by jobsstorm.com</p>
                    <p className="text-[var(--neutral-500)]">CC042429@gmail.com</p>
                </div>
            </div>
        </footer>
    );
}
