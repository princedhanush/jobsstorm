"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import {
    FileText, Upload, Trash2, Eye, MoreVertical,
    File, Image as ImageIcon, Search, Filter, HardDrive,
    Download, Edit2, X, CloudUpload
} from "lucide-react";

export default function DocumentsPage() {
    const [activeTab, setActiveTab] = useState("All");
    const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    // Mock Data
    const [documents, setDocuments] = useState([
        { id: 1, name: "John_Doe_Resume_2025.pdf", type: "Resume", size: "2.4 MB", date: "Oct 24, 2025", format: "PDF" },
        { id: 2, name: "Cover_Letter_Google.docx", type: "Cover Letter", size: "1.1 MB", date: "Oct 20, 2025", format: "DOCX" },
        { id: 3, name: "React_Certification.png", type: "Certificate", size: "4.2 MB", date: "Sep 15, 2025", format: "PNG" },
        { id: 4, name: "Portfolio_Screenshots.zip", type: "Other", size: "15.8 MB", date: "Aug 01, 2025", format: "ZIP" },
        { id: 5, name: "John_Doe_CV_Creative.pdf", type: "Resume", size: "3.1 MB", date: "Jul 12, 2025", format: "PDF" },
    ]);

    const tabs = ["All", "Resume", "Cover Letter", "Certificate", "Other"];

    const filteredDocs = documents.filter(doc => {
        const matchesTab = activeTab === "All" || doc.type === activeTab;
        const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesTab && matchesSearch;
    });

    const handleDelete = (id: number) => {
        if (confirm("Are you sure you want to delete this document?")) {
            setDocuments(documents.filter(doc => doc.id !== id));
        }
    };

    const getFileIcon = (format: string) => {
        switch (format) {
            case "PDF": return <FileText className="h-8 w-8 text-red-500" />;
            case "DOCX": return <FileText className="h-8 w-8 text-blue-500" />;
            case "PNG":
            case "JPG": return <ImageIcon className="h-8 w-8 text-purple-500" />;
            case "ZIP": return <File className="h-8 w-8 text-amber-500" />;
            default: return <File className="h-8 w-8 text-slate-400" />;
        }
    };

    return (
        <div className="p-6 lg:p-8 space-y-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">My Documents</h1>
                    <p className="text-slate-500 dark:text-slate-400">Manage your resumes, cover letters, and certificates.</p>
                </div>
                <Button onClick={() => setIsUploadModalOpen(true)} className="flex items-center gap-2">
                    <Upload className="h-4 w-4" />
                    Upload New
                </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card padding="md" className="bg-gradient-to-br from-indigo-500 to-violet-600 text-white border-none">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-white/20 rounded-lg backdrop-blur-sm">
                            <HardDrive className="h-6 w-6 text-white" />
                        </div>
                        <div>
                            <p className="text-indigo-100 text-sm font-medium">Storage Used</p>
                            <h3 className="text-2xl font-bold">26.6 MB <span className="text-sm font-normal text-indigo-200">/ 500 MB</span></h3>
                        </div>
                    </div>
                    <div className="mt-4 h-1.5 w-full bg-black/20 rounded-full overflow-hidden">
                        <div className="h-full bg-white/80 rounded-full" style={{ width: "5%" }}></div>
                    </div>
                </Card>

                <Card padding="md">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400 rounded-lg">
                            <FileText className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Total Files</p>
                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{documents.length}</h3>
                        </div>
                    </div>
                </Card>

                <Card padding="md">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400 rounded-lg">
                            <File className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Most Recent</p>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white truncate max-w-[150px]">
                                {documents[0]?.name || "None"}
                            </h3>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Main Content */}
            <Card padding="none" className="overflow-hidden">
                {/* Toolbar */}
                <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row gap-4 justify-between items-center bg-slate-50/50 dark:bg-slate-900/50">
                    <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 no-scrollbar">
                        {tabs.map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${activeTab === tab
                                        ? "bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm ring-1 ring-slate-200 dark:ring-slate-700"
                                        : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                    <div className="relative w-full sm:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search files..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-9 pr-4 py-2 rounded-lg border border-slate-200 bg-white text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                        />
                    </div>
                </div>

                {/* File List */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800">
                            <tr>
                                <th className="px-6 py-3 font-medium text-slate-500 dark:text-slate-400">Name</th>
                                <th className="px-6 py-3 font-medium text-slate-500 dark:text-slate-400">Type</th>
                                <th className="px-6 py-3 font-medium text-slate-500 dark:text-slate-400">Size</th>
                                <th className="px-6 py-3 font-medium text-slate-500 dark:text-slate-400">Date Added</th>
                                <th className="px-6 py-3 font-medium text-slate-500 dark:text-slate-400 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                            {filteredDocs.length > 0 ? (
                                filteredDocs.map((doc) => (
                                    <tr key={doc.id} className="group hover:bg-slate-50 dark:hover:bg-slate-900/20 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg">
                                                    {getFileIcon(doc.format)}
                                                </div>
                                                <div>
                                                    <p className="font-medium text-slate-900 dark:text-white group-hover:text-indigo-600 transition-colors cursor-pointer">
                                                        {doc.name}
                                                    </p>
                                                    <p className="text-xs text-slate-500 uppercase">{doc.format}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                                                {doc.type}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-slate-500 dark:text-slate-400">{doc.size}</td>
                                        <td className="px-6 py-4 text-slate-500 dark:text-slate-400">{doc.date}</td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-lg transition-colors" title="View">
                                                    <Eye className="h-4 w-4" />
                                                </button>
                                                <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-lg transition-colors" title="Download">
                                                    <Download className="h-4 w-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(doc.id)}
                                                    className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                                                    title="Delete"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center text-slate-500 dark:text-slate-400">
                                        <div className="flex flex-col items-center justify-center">
                                            <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-full mb-4">
                                                <Search className="h-8 w-8 text-slate-400" />
                                            </div>
                                            <p className="text-lg font-medium text-slate-900 dark:text-white">No documents found</p>
                                            <p className="text-sm mt-1">Try adjusting your search or filters.</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>

            {/* Upload Modal */}
            {isUploadModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Upload Document</h3>
                            <button onClick={() => setIsUploadModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        <div className="p-6 space-y-4">
                            <div className="border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl p-8 text-center hover:border-indigo-500 dark:hover:border-indigo-500 transition-colors cursor-pointer bg-slate-50 dark:bg-slate-900/50 group">
                                <div className="p-4 bg-white dark:bg-slate-800 rounded-full inline-block mb-4 shadow-sm group-hover:scale-110 transition-transform">
                                    <CloudUpload className="h-8 w-8 text-indigo-500" />
                                </div>
                                <p className="text-sm font-medium text-slate-900 dark:text-white">Click to upload or drag and drop</p>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">PDF, DOCX, PNG, JPG up to 10MB</p>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Document Type</label>
                                <select className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white">
                                    <option>Resume</option>
                                    <option>Cover Letter</option>
                                    <option>Certificate</option>
                                    <option>Other</option>
                                </select>
                            </div>
                        </div>

                        <div className="p-6 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-3">
                            <Button variant="ghost" onClick={() => setIsUploadModalOpen(false)}>Cancel</Button>
                            <Button onClick={() => {
                                setIsUploadModalOpen(false);
                                // Mock upload logic
                                alert("File uploaded successfully!");
                            }}>Upload File</Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
