"use client";

import { useEffect, useRef } from "react";

export default function CompanyTicker() {
    const companies = [
        { name: "vodafone", logo: "V" },
        { name: "intel", logo: "I" },
        { name: "TESLA", logo: "T" },
        { name: "AMD", logo: "A" },
        { name: "Talkit", logo: "T" },
        { name: "vodafone", logo: "V" },
        { name: "intel", logo: "I" },
        { name: "TESLA", logo: "T" },
        { name: "AMD", logo: "A" },
        { name: "Talkit", logo: "T" },
    ];

    return (
        <section className="py-8 bg-white border-b border-gray-50 overflow-hidden">
            <style jsx>{`
                @keyframes scroll {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .animate-scroll {
                    animation: scroll 20s linear infinite;
                }
            `}</style>
            <div className="container">
                <p className="text-xs font-semibold text-[var(--neutral-400)] mb-6 text-center md:text-left uppercase tracking-wider">
                    Companies we helped grow
                </p>

                <div className="relative w-full overflow-hidden">
                    <div className="flex w-max animate-scroll gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                        {/* Doubled list for seamless loop */}
                        {[...companies, ...companies].map((company, index) => (
                            <span key={index} className="text-2xl font-bold text-gray-400 hover:text-[var(--primary-700)] whitespace-nowrap">
                                {company.name}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
