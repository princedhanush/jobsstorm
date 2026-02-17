"use client";

import React, { useState } from 'react';
import {
    MapPin, Mail, Phone, Globe, Download, ExternalLink,
    Briefcase, GraduationCap, Award, CheckCircle,
    ChevronDown, ChevronUp, Share2, Copy, ShieldCheck,
    Linkedin, Github, Twitter
} from 'lucide-react';

export default function EProfileView() {
    const [expandedSection, setExpandedSection] = useState<string | null>('education');
    const [copied, setCopied] = useState(false);

    const toggleSection = (section: string) => {
        setExpandedSection(expandedSection === section ? null : section);
    };

    const handleShare = () => {
        const url = window.location.href;
        navigator.clipboard.writeText(url).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    };

    // Data matching Candidate Profile (John Doe)
    const candidate = {
        name: "John Doe",
        role: "Senior Frontend Developer",
        location: "San Francisco, CA",
        email: "john.doe@example.com",
        phone: "+1 (555) 123-4567",
        bio: "Passionate frontend developer with 5+ years of experience building scalable web applications. Expert in React, Next.js, and Tailwind CSS.",
        skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js"],
        socials: {
            linkedin: "linkedin.com/in/johndoe",
            github: "github.com/johndoe",
            twitter: "twitter.com/johndoe",
            portfolio: "johndoe.dev"
        },
        experience: [
            {
                id: 1,
                role: "Senior Frontend Developer",
                company: "Tech Corp Inc.",
                duration: "2021 - Present",
                description: "Leading the frontend team in building scalable web applications using React and Next.js."
            },
            {
                id: 2,
                role: "Frontend Developer",
                company: "StartupXYZ",
                duration: "2019 - 2021",
                description: "Developed and maintained multiple client-facing websites and internal tools."
            }
        ],
        education: [
            {
                id: 1,
                degree: "B.S. Computer Science",
                school: "University of Technology",
                year: "2015 - 2019",
                details: "Graduated with Honors. Capstone project focused on AI-driven web accessibility tools."
            }
        ],
        certifications: [
            {
                id: 1,
                name: "AWS Certified Solutions Architect",
                issuer: "Amazon Web Services",
                year: "2023"
            },
            {
                id: 2,
                name: "Meta Frontend Developer Professional Certificate",
                issuer: "Coursera",
                year: "2022"
            }
        ]
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6 lg:p-12 font-sans">
            <div className="max-w-7xl mx-auto bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row min-h-[800px]">

                {/* Sidebar Section */}
                <div className="w-full lg:w-[350px] bg-slate-50 dark:bg-slate-900/50 border-r border-slate-200 dark:border-slate-800 p-8 flex flex-col">
                    <div className="text-center mb-8">
                        <div className="relative inline-block mb-4">
                            <div className="w-32 h-32 rounded-full p-1 bg-gradient-to-br from-indigo-500 to-purple-500 mx-auto">
                                <img
                                    src="https://ui-avatars.com/api/?name=John+Doe&background=6366f1&color=fff"
                                    alt="Profile"
                                    className="w-full h-full rounded-full object-cover border-4 border-white dark:border-slate-900"
                                />
                            </div>
                            <div className="absolute bottom-1 right-1 bg-emerald-500 w-6 h-6 rounded-full border-4 border-white dark:border-slate-900 flex items-center justify-center">
                                <CheckCircle className="w-3 h-3 text-white" />
                            </div>
                        </div>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{candidate.name}</h1>
                        <p className="text-indigo-600 dark:text-indigo-400 font-medium mb-4">{candidate.role}</p>

                        <div className="flex justify-center gap-3 mb-6">
                            <a href={`https://${candidate.socials.linkedin}`} target="_blank" rel="noreferrer" className="p-2 bg-white dark:bg-slate-800 rounded-full shadow-sm hover:text-indigo-600 transition-colors text-slate-500">
                                <Linkedin className="w-4 h-4" />
                            </a>
                            <a href={`https://${candidate.socials.github}`} target="_blank" rel="noreferrer" className="p-2 bg-white dark:bg-slate-800 rounded-full shadow-sm hover:text-indigo-600 transition-colors text-slate-500">
                                <Github className="w-4 h-4" />
                            </a>
                            <a href={`https://${candidate.socials.twitter}`} target="_blank" rel="noreferrer" className="p-2 bg-white dark:bg-slate-800 rounded-full shadow-sm hover:text-indigo-600 transition-colors text-slate-500">
                                <Twitter className="w-4 h-4" />
                            </a>
                            <a href={`https://${candidate.socials.portfolio}`} target="_blank" rel="noreferrer" className="p-2 bg-white dark:bg-slate-800 rounded-full shadow-sm hover:text-indigo-600 transition-colors text-slate-500">
                                <Globe className="w-4 h-4" />
                            </a>
                        </div>

                        <button
                            onClick={handleShare}
                            className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition-all shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2"
                        >
                            {copied ? <CheckCircle className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                            {copied ? "Link Copied!" : "Share Profile"}
                        </button>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">About</h3>
                            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                {candidate.bio}
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Skills</h3>
                            <div className="flex flex-wrap gap-2">
                                {candidate.skills.map(skill => (
                                    <span key={skill} className="px-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full text-xs font-medium text-slate-700 dark:text-slate-300">
                                        {skill}
                                    </span>

                                ))}
                            </div>
                        </div>

                        <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Notes</h3>
                            <textarea
                                placeholder="Add private notes about this candidate..."
                                className="w-full h-24 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                            ></textarea>
                        </div>
                    </div>
                </div>

                {/* Main Content Section */}
                <div className="flex-1 p-8 lg:p-12 bg-white dark:bg-slate-900">

                    {/* Header Actions */}
                    <div className="flex flex-wrap gap-4 justify-end mb-8">
                        <button className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors flex items-center gap-2">
                            <Download className="w-4 h-4" /> Download Resume
                        </button>
                        <button className="px-4 py-2 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-lg text-sm font-medium hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors flex items-center gap-2">
                            <Mail className="w-4 h-4" /> Send Email
                        </button>
                    </div>

                    {/* Basic Info Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl text-indigo-600 dark:text-indigo-400">
                                <MapPin className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Location</p>
                                <p className="text-slate-900 dark:text-white font-medium">{candidate.location}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-xl text-purple-600 dark:text-purple-400">
                                <Mail className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Email</p>
                                <p className="text-slate-900 dark:text-white font-medium">{candidate.email}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-600 dark:text-blue-400">
                                <Phone className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Phone</p>
                                <p className="text-slate-900 dark:text-white font-medium">{candidate.phone}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl text-emerald-600 dark:text-emerald-400">
                                <Globe className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Website</p>
                                <p className="text-slate-900 dark:text-white font-medium">{candidate.socials.portfolio}</p>
                            </div>
                        </div>
                    </div>

                    {/* Verified Documents Section */}
                    <div className="mb-8">
                        <div
                            className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                            onClick={() => toggleSection('documents')}
                        >
                            <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-3">
                                <ShieldCheck className="w-5 h-5 text-emerald-500" />
                                Verified Documents
                            </h3>
                            {expandedSection === 'documents' ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                        </div>

                        {expandedSection === 'documents' && (
                            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 animate-in fade-in slide-in-from-top-2 duration-200">
                                {[
                                    { name: "Passport", size: "2.4 MB", type: "PDF" },
                                    { name: "Police Clearance", size: "1.1 MB", type: "PDF" },
                                    { name: "Degree Certificate", size: "3.5 MB", type: "PDF" }
                                ].map((doc) => (
                                    <button
                                        key={doc.name}
                                        onClick={() => {
                                            const btn = document.getElementById(`dl-btn-${doc.name}`);
                                            if (btn) {
                                                const originalText = btn.innerText;
                                                btn.innerHTML = `<span class="flex items-center gap-2"><svg class="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg> Downloading...</span>`;
                                                setTimeout(() => {
                                                    btn.innerHTML = `<span class="flex items-center gap-2 text-emerald-600"><svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg> Downloaded</span>`;
                                                    setTimeout(() => {
                                                        // Reset after a while
                                                        btn.innerHTML = originalText;
                                                    }, 3000);
                                                }, 1500);
                                            }
                                        }}
                                        className="relative p-4 border border-slate-200 dark:border-slate-700 rounded-xl flex flex-col items-center gap-3 hover:border-indigo-500 dark:hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/10 transition-all group overflow-hidden"
                                    >
                                        <div className="absolute top-2 right-2">
                                            <ShieldCheck className="w-4 h-4 text-emerald-500 opacity-50 group-hover:opacity-100 transition-opacity" />
                                        </div>
                                        <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center group-hover:bg-indigo-100 dark:group-hover:bg-indigo-900/30 transition-colors">
                                            <Download className="w-6 h-6 text-slate-500 group-hover:text-indigo-600 dark:text-slate-400 dark:group-hover:text-indigo-400" />
                                        </div>
                                        <div className="text-center">
                                            <span className="block text-sm font-bold text-slate-700 dark:text-slate-300">{doc.name}</span>
                                            <span className="text-xs text-slate-400 font-medium">{doc.type} • {doc.size}</span>
                                        </div>
                                        <div id={`dl-btn-${doc.name}`} className="mt-1 text-xs font-medium text-indigo-600 dark:text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity">
                                            Click to Download
                                        </div>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Experience Timeline */}
                    <div className="mb-10">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                            <Briefcase className="w-5 h-5 text-indigo-500" />
                            Experience
                        </h3>
                        <div className="space-y-8 relative pl-4 border-l-2 border-slate-200 dark:border-slate-800 ml-3">
                            {candidate.experience.map((exp) => (
                                <div key={exp.id} className="relative pl-8">
                                    <div className="absolute -left-[21px] top-1.5 w-4 h-4 rounded-full bg-indigo-600 border-4 border-white dark:border-slate-900 shadow-sm"></div>
                                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                                        <h4 className="text-lg font-bold text-slate-900 dark:text-white">{exp.role}</h4>
                                        <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 px-3 py-1 rounded-full">{exp.duration}</span>
                                    </div>
                                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-2">{exp.company}</p>
                                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                                        {exp.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Education Accordion */}
                    <div className="mb-6">
                        <div
                            className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                            onClick={() => toggleSection('education')}
                        >
                            <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-3">
                                <GraduationCap className="w-5 h-5 text-indigo-500" />
                                Education
                            </h3>
                            {expandedSection === 'education' ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                        </div>

                        {expandedSection === 'education' && (
                            <div className="mt-4 space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
                                {candidate.education.map((edu) => (
                                    <div key={edu.id} className="p-5 border border-slate-100 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 shadow-sm">
                                        <div className="flex justify-between items-start mb-2">
                                            <div>
                                                <h4 className="font-bold text-slate-900 dark:text-white">{edu.school}</h4>
                                                <p className="text-indigo-600 dark:text-indigo-400 text-sm font-medium">{edu.degree}</p>
                                            </div>
                                            <span className="text-xs font-medium text-slate-400">{edu.year}</span>
                                        </div>
                                        <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">
                                            {edu.details}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Certifications Accordion */}
                    <div className="mb-6">
                        <div
                            className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                            onClick={() => toggleSection('certifications')}
                        >
                            <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-3">
                                <Award className="w-5 h-5 text-indigo-500" />
                                Certifications
                            </h3>
                            {expandedSection === 'certifications' ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                        </div>

                        {expandedSection === 'certifications' && (
                            <div className="mt-4 space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
                                {candidate.certifications.map((cert) => (
                                    <div key={cert.id} className="flex items-center gap-4 p-4 border border-slate-100 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 shadow-sm">
                                        <div className="w-10 h-10 rounded-full bg-yellow-50 dark:bg-yellow-900/20 flex items-center justify-center text-yellow-600 dark:text-yellow-400">
                                            <Award className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900 dark:text-white text-sm">{cert.name}</h4>
                                            <p className="text-xs text-slate-500 dark:text-slate-400">{cert.issuer} • {cert.year}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
}
