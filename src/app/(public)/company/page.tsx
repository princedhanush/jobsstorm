import Link from "next/link";

export default function CompanyLandingPage() {
    return (
        <div className="min-h-screen bg-background text-foreground overflow-hidden">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
                    <div className="absolute top-20 right-10 w-80 h-80 bg-accent/20 rounded-full blur-[100px] animate-pulse-soft" />
                    <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary/10 rounded-full blur-[100px] animate-pulse-soft" style={{ animationDelay: "1.5s" }} />
                </div>

                <div className="container relative z-10 text-center">
                    <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-accent/20 bg-accent/5 backdrop-blur-sm">
                        <span className="text-sm font-medium text-accent">
                            💼 For Employers & Recruiters
                        </span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">
                        Hire the <span className="text-gradient-secondary">Top 1%</span> <br />
                        of Talent Effortlessly
                    </h1>

                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
                        Streamline your recruitment process with our AI-powered platform. Find, vet, and hire the best candidates in record time.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            href="/register?type=company"
                            className="px-8 py-4 rounded-full bg-foreground text-background font-semibold hover:bg-foreground/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
                        >
                            Post a Job for Free
                        </Link>
                        <Link
                            href="/contact"
                            className="px-8 py-4 rounded-full bg-white border border-border text-foreground font-semibold hover:bg-surface transition-all hover:-translate-y-1"
                        >
                            Contact Sales
                        </Link>
                    </div>
                </div>
            </section>

            {/* Solutions Section */}
            <section className="py-24 bg-surface/50">
                <div className="container">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Recruitment Solved</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Everything you need to build your dream team, all in one place.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            {
                                title: "AI Candidate Matching",
                                description: "Our algorithms analyze thousands of profiles to find the perfect match for your job description.",
                                icon: "🤖",
                            },
                            {
                                title: "Automated Screening",
                                description: "Save time with automated resume screening and initial assessments.",
                                icon: "⚡",
                            },
                            {
                                title: "Collaborative Hiring",
                                description: "Invite your team, share feedback, and make decisions together in real-time.",
                                icon: "👥",
                            },
                            {
                                title: "Employer Branding",
                                description: "Showcase your company culture and attract top talent with a custom company page.",
                                icon: "🌟",
                            },
                            {
                                title: "Analytics & Insights",
                                description: "Track your recruitment pipeline and optimize your hiring strategy with detailed analytics.",
                                icon: "📊",
                            },
                            {
                                title: "Global Reach",
                                description: "Access a global pool of talent and hire remotely with ease.",
                                icon: "🌍",
                            },
                        ].map((feature, index) => (
                            <div key={index} className="glass-panel p-8 rounded-2xl hover:border-accent/30 transition-colors group">
                                <div className="w-12 h-12 rounded-xl bg-surface flex items-center justify-center text-2xl mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 relative overflow-hidden">
                <div className="container relative z-10">
                    <div className="glass-panel p-12 rounded-3xl text-center max-w-4xl mx-auto border-accent/20 bg-gradient-to-b from-surface to-background">
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Your Hiring?</h2>
                        <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
                            Join thousands of companies who trust JobsStorm to build their teams.
                        </p>
                        <Link
                            href="/register?type=company"
                            className="inline-block px-10 py-4 rounded-full bg-accent text-white font-bold text-lg hover:bg-accent-dark transition-all shadow-lg shadow-accent/25 hover:shadow-accent/40 hover:-translate-y-1"
                        >
                            Start Hiring Now
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
