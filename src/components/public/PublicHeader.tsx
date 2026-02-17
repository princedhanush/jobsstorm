"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export default function PublicHeader() {
    const pathname = usePathname();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

    // V2 Links with potential dropdowns
    const navLinks = [
        { name: "For Jobseekers", href: "/" },
        { name: "For Companies", href: "/company" },
        {
            name: "About Us",
            href: "/about",
            children: [
                { name: "Company Overview", href: "/about" },
                { name: "Pricing & Plans", href: "/pricing" }
            ]
        },
        { name: "Resources", href: "/resources" },
    ];

    const handleMouseEnter = (name: string) => {
        if (dropdownTimeoutRef.current) {
            clearTimeout(dropdownTimeoutRef.current);
        }
        setActiveDropdown(name);
    };

    const handleMouseLeave = () => {
        dropdownTimeoutRef.current = setTimeout(() => {
            setActiveDropdown(null);
        }, 150); // slight delay for better UX
    };

    return (
        <header className="sticky top-0 z-50 w-full bg-white border-b border-[var(--neutral-100)]">
            <div className="container flex h-20 items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <img src="/assets/logo.png" alt="JobsStorm" className="h-8 md:h-10 w-auto" />
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <div
                            key={link.name}
                            className="relative"
                            onMouseEnter={() => link.children && handleMouseEnter(link.name)}
                            onMouseLeave={() => link.children && handleMouseLeave()}
                        >
                            {link.children ? (
                                <button
                                    className={`flex items-center gap-1 text-sm font-medium transition-colors hover:text-[var(--primary-700)] ${pathname.startsWith(link.href) || pathname === '/pricing' ? "text-[var(--neutral-900)] font-semibold" : "text-[var(--neutral-500)]"}`}
                                >
                                    {link.name}
                                    <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${activeDropdown === link.name ? "rotate-180" : ""}`} />
                                </button>
                            ) : (
                                <Link
                                    href={link.href}
                                    className={`text-sm font-medium transition-colors hover:text-[var(--primary-700)] ${pathname === link.href ? "text-[var(--neutral-900)] font-semibold" : "text-[var(--neutral-500)]"}`}
                                >
                                    {link.name}
                                </Link>
                            )}

                            {/* Dropdown Menu */}
                            {link.children && activeDropdown === link.name && (
                                <div className="absolute top-full left-0 mt-2 w-48 rounded-xl bg-white shadow-lg ring-1 ring-black/5 p-2 animate-in fade-in zoom-in-95 duration-200">
                                    {link.children.map((child) => (
                                        <Link
                                            key={child.name}
                                            href={child.href}
                                            className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-[var(--primary-50)] hover:text-[var(--primary-700)] rounded-lg transition-colors"
                                            onClick={() => setActiveDropdown(null)}
                                        >
                                            {child.name}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </nav>

                {/* Action Buttons */}
                <div className="hidden md:flex items-center gap-4">
                    <Link
                        href="/contact"
                        className="px-5 py-2.5 rounded-lg border border-[var(--primary-200)] text-[var(--primary-700)] text-sm font-medium hover:bg-[var(--primary-100)] transition-all"
                    >
                        Contact Us
                    </Link>
                    <Link
                        href="/register"
                        className="px-6 py-2.5 rounded-lg bg-[var(--primary-900)] text-white text-sm font-medium hover:bg-[var(--primary-700)] transition-all shadow-md"
                    >
                        Sign up
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden p-2 text-[var(--neutral-700)]"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-gray-100 shadow-xl p-4 flex flex-col gap-4 animate-in slide-in-from-top-2">
                    {navLinks.map((link) => (
                        <div key={link.name}>
                            {link.children ? (
                                <div className="space-y-2">
                                    <div className="p-2 font-medium text-[var(--neutral-700)]">{link.name}</div>
                                    <div className="pl-4 space-y-2 border-l-2 border-gray-100 ml-2">
                                        {link.children.map((child) => (
                                            <Link
                                                key={child.name}
                                                href={child.href}
                                                className="block p-2 text-sm text-[var(--neutral-600)] hover:text-[var(--primary-700)]"
                                                onClick={() => setIsMobileMenuOpen(false)}
                                            >
                                                {child.name}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            ) : (
                                <Link
                                    href={link.href}
                                    className="block p-2 text-[var(--neutral-700)] hover:bg-[var(--primary-50)] rounded-lg"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            )}
                        </div>
                    ))}
                    <div className="h-px bg-gray-100 my-2"></div>
                    <Link
                        href="/contact"
                        className="p-2 text-center text-[var(--primary-700)] border border-[var(--primary-100)] rounded-lg font-medium"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        Contact Us
                    </Link>
                    <Link
                        href="/register"
                        className="p-2 text-center bg-[var(--primary-900)] text-white rounded-lg font-medium"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        Sign up
                    </Link>
                </div>
            )}
        </header>
    );
}
