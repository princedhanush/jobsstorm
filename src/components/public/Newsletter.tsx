"use client";

import { Mail } from "lucide-react";

export default function Newsletter() {
    return (
        <section className="py-20 bg-[var(--secondary-50)]">
            <div className="container max-w-4xl text-center">
                <div className="mb-4 inline-flex items-center justify-center h-16 w-16 rounded-full bg-[var(--primary-100)] text-[var(--primary-700)]">
                    <Mail size={32} />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-[var(--neutral-900)] mb-4">
                    Stay Ahead of the Curve
                </h2>
                <p className="text-[var(--neutral-700)] mb-8 text-lg">
                    Join our newsletter to get weekly job updates, career advice, and industry insights delivered straight to your inbox.
                </p>

                <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
                    <input
                        type="email"
                        placeholder="Enter your email address"
                        className="flex-1 h-14 px-6 rounded-xl border border-[var(--neutral-300)] bg-white focus:border-[var(--primary-500)] focus:ring-2 focus:ring-[var(--primary-200)] outline-none transition-all placeholder-[var(--neutral-500)] text-[var(--neutral-900)]"
                        required
                    />
                    <button
                        type="submit"
                        className="h-14 px-8 bg-[var(--primary-700)] text-white font-bold rounded-xl hover:bg-[var(--primary-900)] shadow-lg hover:shadow-xl transition-all"
                    >
                        Subscribe
                    </button>
                </form>

                <p className="mt-4 text-xs text-[var(--neutral-500)]">
                    We value your privacy. Unsubscribe at any time.
                </p>
            </div>
        </section>
    );
}
