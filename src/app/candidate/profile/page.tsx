"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import {
    User, Mail, Phone, MapPin, Globe, Linkedin, Github, Upload, Save,
    Briefcase, GraduationCap, Award, FileText, Plus, X, Calendar, CreditCard, ShieldCheck, FileCheck
} from "lucide-react";
import { DocumentUploadCard } from "@/components/eprofile/DocumentUploadCard";

export default function CandidateProfile() {
    const [isLoading, setIsLoading] = useState(false);
    const [skills, setSkills] = useState(["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js"]);
    const [newSkill, setNewSkill] = useState("");

    const [experiences, setExperiences] = useState([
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
    ]);

    const [education, setEducation] = useState([
        {
            id: 1,
            degree: "B.S. Computer Science",
            school: "University of Technology",
            year: "2015 - 2019"
        }
    ]);

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setTimeout(() => setIsLoading(false), 1000);
    };

    const addSkill = (e: React.FormEvent) => {
        e.preventDefault();
        if (newSkill.trim() && !skills.includes(newSkill.trim())) {
            setSkills([...skills, newSkill.trim()]);
            setNewSkill("");
        }
    };

    const removeSkill = (skillToRemove: string) => {
        setSkills(skills.filter(skill => skill !== skillToRemove));
    };

    return (
        <div className="p-6 lg:p-8 max-w-5xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">E-Identity Portfolio</h1>
                    <p className="text-slate-500 dark:text-slate-400">Your professional digital identity and portfolio.</p>
                </div>
                <button
                    onClick={handleSave}
                    disabled={isLoading}
                    className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg font-medium transition-colors disabled:opacity-70"
                >
                    {isLoading ? (
                        <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    ) : (
                        <Save className="h-4 w-4" />
                    )}
                    Save Changes
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Avatar, Bio, Skills */}
                <div className="space-y-6">
                    <Card padding="md" className="text-center">
                        <div className="relative inline-block mb-4 group">
                            <div className="h-32 w-32 rounded-full overflow-hidden border-4 border-slate-100 dark:border-slate-800 mx-auto">
                                <img
                                    src="https://ui-avatars.com/api/?name=John+Doe&background=6366f1&color=fff"
                                    alt="Profile"
                                    className="h-full w-full object-cover"
                                />
                            </div>
                            <button className="absolute bottom-0 right-0 p-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-500 transition-colors shadow-lg">
                                <Upload className="h-4 w-4" />
                            </button>
                        </div>
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white">John Doe</h2>
                        <p className="text-slate-500 dark:text-slate-400">Senior Frontend Developer</p>

                        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 text-left space-y-3">
                            <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                                <MapPin className="h-4 w-4 text-slate-400" />
                                San Francisco, CA
                            </div>
                            <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                                <Mail className="h-4 w-4 text-slate-400" />
                                john.doe@example.com
                            </div>
                            <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                                <Phone className="h-4 w-4 text-slate-400" />
                                +1 (555) 123-4567
                            </div>
                        </div>
                    </Card>

                    <Card padding="md">
                        <h3 className="font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                            <Award className="h-4 w-4 text-indigo-500" />
                            Skills
                        </h3>
                        <div className="flex flex-wrap gap-2 mb-4">
                            {skills.map(skill => (
                                <span key={skill} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/50">
                                    {skill}
                                    <button onClick={() => removeSkill(skill)} className="ml-1.5 text-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-300">
                                        <X className="h-3 w-3" />
                                    </button>
                                </span>
                            ))}
                        </div>
                        <form onSubmit={addSkill} className="flex gap-2">
                            <input
                                type="text"
                                value={newSkill}
                                onChange={(e) => setNewSkill(e.target.value)}
                                placeholder="Add a skill..."
                                className="flex-1 min-w-0 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                            />
                            <button
                                type="submit"
                                disabled={!newSkill.trim()}
                                className="p-1.5 bg-slate-100 text-slate-600 rounded-md hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700 disabled:opacity-50"
                            >
                                <Plus className="h-4 w-4" />
                            </button>
                        </form>
                    </Card>

                    <Card padding="md">
                        <h3 className="font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                            <FileText className="h-4 w-4 text-indigo-500" />
                            Resume
                        </h3>
                        <div className="p-4 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-lg text-center hover:border-indigo-500 dark:hover:border-indigo-500 transition-colors cursor-pointer bg-slate-50 dark:bg-slate-900/50">
                            <Upload className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                            <p className="text-sm font-medium text-slate-900 dark:text-white">Upload Resume</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">PDF, DOCX up to 5MB</p>
                        </div>
                    </Card>
                </div>



                {/* Right Column: Details & Experience */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Personal Details */}
                    <Card padding="lg">
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                            <User className="h-5 w-5 text-indigo-500" />
                            Personal Details
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input label="First Name" defaultValue="John" />
                            <Input label="Last Name" defaultValue="Doe" />
                            <Input label="Date of Birth" type="date" defaultValue="1990-05-15" icon={<Calendar className="h-4 w-4" />} />
                            <Input label="Nationality" defaultValue="American" icon={<Globe className="h-4 w-4" />} />
                            <Input label="Passport Number" defaultValue="A12345678" icon={<CreditCard className="h-4 w-4" />} />
                            <Input label="Location" defaultValue="San Francisco, CA" icon={<MapPin className="h-4 w-4" />} />
                        </div>
                        <div className="mt-6">
                            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Professional Summary</label>
                            <textarea
                                rows={4}
                                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-indigo-500"
                                defaultValue="Passionate frontend developer with 5+ years of experience building scalable web applications. Expert in React, Next.js, and Tailwind CSS."
                            />
                        </div>
                    </Card>

                    {/* Document Uploads Section */}
                    <Card padding="lg">
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                            <ShieldCheck className="h-5 w-5 text-indigo-500" />
                            Verified Documents
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <DocumentUploadCard
                                type="PASSPORT"
                                label="Passport"
                                accept=".jpg,.png,.pdf"
                                required
                                onUpload={async (file, metadata) => {
                                    const formData = new FormData();
                                    formData.append('file', file);
                                    formData.append('type', 'PASSPORT');
                                    if (metadata) formData.append('metadata', JSON.stringify(metadata));
                                    await fetch('/api/profile/me/documents', { method: 'POST', body: formData });
                                }}
                            />
                            <DocumentUploadCard
                                type="EDUCATION"
                                label="Education Certificate"
                                accept=".pdf,.jpg,.png"
                                required
                                onUpload={async (file, metadata) => {
                                    const formData = new FormData();
                                    formData.append('file', file);
                                    formData.append('type', 'EDUCATION');
                                    await fetch('/api/profile/me/documents', { method: 'POST', body: formData });
                                }}
                            />
                            <DocumentUploadCard
                                type="PCC"
                                label="Police Clearance"
                                accept=".pdf,.jpg,.png"
                                required
                                onUpload={async (file, metadata) => {
                                    const formData = new FormData();
                                    formData.append('file', file);
                                    formData.append('type', 'PCC');
                                    await fetch('/api/profile/me/documents', { method: 'POST', body: formData });
                                }}
                            />
                        </div>
                    </Card>

                    {/* Professional Experience */}
                    <Card padding="lg">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                                <Briefcase className="h-5 w-5 text-indigo-500" />
                                Professional Experience
                            </h3>
                            <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-1">
                                <Plus className="h-4 w-4" /> Add Experience
                            </button>
                        </div>
                        <div className="space-y-6">
                            {experiences.map((exp) => (
                                <div key={exp.id} className="relative pl-6 border-l-2 border-slate-200 dark:border-slate-800 last:pb-0 pb-6">
                                    <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-indigo-600 border-4 border-white dark:border-slate-900"></div>
                                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-1">
                                        <h4 className="text-base font-bold text-slate-900 dark:text-white">{exp.role}</h4>
                                        <span className="text-xs font-medium text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">{exp.duration}</span>
                                    </div>
                                    <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400 mb-2">{exp.company}</p>
                                    <p className="text-sm text-slate-600 dark:text-slate-300">{exp.description}</p>
                                </div>
                            ))}
                        </div>
                    </Card>

                    {/* Education */}
                    <Card padding="lg">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                                <GraduationCap className="h-5 w-5 text-indigo-500" />
                                Education
                            </h3>
                            <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-1">
                                <Plus className="h-4 w-4" /> Add Education
                            </button>
                        </div>
                        <div className="space-y-4">
                            {education.map((edu) => (
                                <div key={edu.id} className="flex items-start gap-4 p-4 rounded-lg bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800">
                                    <div className="p-2 bg-white dark:bg-slate-800 rounded-lg shadow-sm">
                                        <GraduationCap className="h-6 w-6 text-indigo-600" />
                                    </div>
                                    <div>
                                        <h4 className="text-base font-bold text-slate-900 dark:text-white">{edu.degree}</h4>
                                        <p className="text-sm text-slate-600 dark:text-slate-300">{edu.school}</p>
                                        <p className="text-xs text-slate-500 mt-1">{edu.year}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>

                    {/* Social Links */}
                    <Card padding="lg">
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Social Links</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input label="LinkedIn" defaultValue="linkedin.com/in/johndoe" icon={<Linkedin className="h-4 w-4" />} />
                            <Input label="GitHub" defaultValue="github.com/johndoe" icon={<Github className="h-4 w-4" />} />
                            <Input label="Twitter" defaultValue="twitter.com/johndoe" icon={<Globe className="h-4 w-4" />} />
                            <Input label="Portfolio" defaultValue="johndoe.dev" icon={<Globe className="h-4 w-4" />} />
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
