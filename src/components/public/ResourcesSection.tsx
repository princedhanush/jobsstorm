"use client";

import { ArrowRight, BookOpen } from "lucide-react";
import Image from "next/image";

export default function ResourcesSection() {
    const blogs = [
        {
            id: 1,
            category: "Career Advice",
            title: "10 Tips to Ace Your Next Remote Interview",
            readTime: "5 min read",
            image: "https://placehold.co/600x400/DCCBFF/4B1FBF?text=Interview+Tips" // Placeholder
        },
        {
            id: 2,
            category: "Industry Trends",
            title: "The Future of AI in Software Development",
            readTime: "8 min read",
            image: "https://placehold.co/600x400/E8E3FB/8C52FF?text=AI+Future" // Placeholder
        },
        {
            id: 3,
            category: "Resume Guide",
            title: "How to specificy ATS-Friendly Resumes",
            readTime: "6 min read",
            image: "https://placehold.co/600x400/F4EEFF/B88BFF?text=Resume+Guide" // Placeholder
        }
    ];

    return (
        <section className="py-20 bg-[var(--surface)]">
            <div className="container">
                <div className="flex items-end justify-between mb-10">
                    <div>
                        <h2 className="text-3xl font-bold text-[var(--neutral-900)] mb-2">
                            Latest Insights & Resources
                        </h2>
                        <p className="text-[var(--neutral-700)]">
                            Expert advice to help you navigate your career path.
                        </p>
                    </div>
                    <button className="hidden md:flex items-center gap-2 text-[var(--primary-700)] font-semibold hover:underline">
                        View All Articles <ArrowRight size={20} />
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {blogs.map((blog) => (
                        <div key={blog.id} className="group cursor-pointer">
                            <div className="relative overflow-hidden rounded-2xl mb-4 shadow-sm group-hover:shadow-[var(--shadow-md)] transition-all">
                                {/* Using a simple div as placeholder if Image fails or for prototype speed; 
                    In real app use next/image with valid src */}
                                <div
                                    className="h-48 w-full bg-cover bg-center transform group-hover:scale-105 transition-transform duration-500"
                                    style={{ backgroundImage: `url(${blog.image})` }}
                                />
                                <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-bold text-[var(--primary-900)] uppercase tracking-wider">
                                    {blog.category}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center gap-2 text-xs text-[var(--neutral-500)] font-medium">
                                    <BookOpen size={14} />
                                    {blog.readTime}
                                </div>
                                <h3 className="text-xl font-bold text-[var(--neutral-900)] leading-tight group-hover:text-[var(--primary-700)] transition-colors">
                                    {blog.title}
                                </h3>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="md:hidden mt-8 text-center">
                    <button className="flex items-center justify-center gap-2 text-[var(--primary-700)] font-semibold hover:underline">
                        View All Articles <ArrowRight size={20} />
                    </button>
                </div>
            </div>
        </section>
    );
}
