"use client";

import { QrCode } from "lucide-react";

export default function MobileAppCTA() {
    return (
        <section className="py-8 bg-white">
            <div className="container">
                <div className="rounded-2xl overflow-hidden bg-[var(--neutral-900)] text-white relative flex flex-col md:flex-row items-center justify-between p-8 md:px-12 md:py-10">

                    {/* Decorative Patterns */}
                    <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-r from-transparent to-[var(--primary-900)]/30 opacity-50"></div>
                    <div className="bg-[var(--primary-500)] w-64 h-64 rounded-full blur-[100px] absolute -bottom-32 -left-10 opacity-20"></div>

                    <div className="relative z-10 max-w-lg mb-6 md:mb-0">
                        <div className="flex items-center gap-2 mb-2 text-[var(--accent-pink)] text-xs font-semibold uppercase tracking-wide">
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-pink)]"></span> Coming Soon
                        </div>
                        <h2 className="text-2xl md:text-3xl font-bold mb-2 leading-tight">
                            We are launching a mobile app for JobsStorm
                        </h2>
                        <p className="text-[var(--neutral-400)] text-xs md:text-sm max-w-sm mb-4">
                            Prepare based out of this! Get ready to apply for jobs on the go with our upcoming mobile experience.
                        </p>
                        <div className="flex items-center gap-2 text-[var(--neutral-400)] text-xs font-medium opacity-50 grayscale">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" className="h-5" alt="Play Store" />
                            <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" className="h-5" alt="App Store" />
                        </div>
                    </div>

                    <div className="relative z-10 bg-white/10 p-3 rounded-xl backdrop-blur-sm border border-white/10">
                        <div className="text-center">
                            <QrCode size={80} className="text-white mx-auto mb-2 opacity-80" />
                            <span className="text-[10px] uppercase tracking-wide font-bold">Coming Soon</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
