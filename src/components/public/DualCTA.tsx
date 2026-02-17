"use client";

import { ArrowRight } from "lucide-react";

export default function DualCTA() {
    return (
        <section className="py-12 bg-white">
            <div className="container">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {/* Candidate CTA */}
                    <div className="p-8 rounded-2xl bg-[var(--neutral-100)] relative overflow-hidden group hover:shadow-md transition-all">
                        <div className="relative z-10 max-w-sm">
                            <h2 className="text-2xl font-bold text-[var(--neutral-900)] mb-3">
                                Become a Candidate
                            </h2>
                            <p className="text-[var(--neutral-500)] text-sm mb-6 leading-relaxed">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras cursus a dolor convallis efficitur.
                            </p>
                            <button className="px-5 py-2.5 bg-white text-[var(--primary-700)] text-sm font-bold rounded-lg shadow-sm hover:shadow-md transition-all flex items-center gap-2">
                                Register Now <ArrowRight size={16} />
                            </button>
                        </div>
                    </div>

                    {/* Employer CTA */}
                    <div className="p-8 rounded-2xl bg-[var(--primary-700)] relative overflow-hidden group text-white hover:shadow-md transition-all">
                        <div className="relative z-10 max-w-sm">
                            <h2 className="text-2xl font-bold mb-3">
                                Become an Employer
                            </h2>
                            <p className="text-[var(--primary-100)] text-sm mb-6 leading-relaxed">
                                Cras in massa pellentesque, mollis ligula non, luctus dui. Morbi sed efficitur dolor. Pelque augue risus, alip.
                            </p>
                            <button className="px-5 py-2.5 bg-white text-[var(--primary-700)] text-sm font-bold rounded-lg shadow-sm hover:shadow-md transition-all flex items-center gap-2">
                                Register Now <ArrowRight size={16} />
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
