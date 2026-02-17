"use client";

import React, { useState, useRef } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Upload, FileText, CheckCircle, AlertCircle, ArrowRight, RefreshCw, X, Loader2 } from "lucide-react";

export default function ResumeMatcher() {
    const [jobDescription, setJobDescription] = useState("");
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [analysisStep, setAnalysisStep] = useState("");
    const [uploadedFile, setUploadedFile] = useState<File | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [matchResult, setMatchResult] = useState<null | {
        score: number;
        missingKeywords: string[];
        matchedKeywords: string[];
        tips: string[];
    }>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setUploadedFile(e.target.files[0]);
            setMatchResult(null); // Reset results on new file
        }
    };

    const triggerFileUpload = () => {
        fileInputRef.current?.click();
    };

    const removeFile = () => {
        setUploadedFile(null);
        setMatchResult(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    const handleAnalyze = () => {
        if (!jobDescription.trim() || !uploadedFile) return;

        setIsAnalyzing(true);
        setMatchResult(null);

        // Simulate realistic analysis steps
        const steps = [
            "Parsing resume document...",
            "Extracting skills and experience...",
            "Analyzing job requirements...",
            "Comparing profiles...",
            "Generating insights..."
        ];

        let stepIndex = 0;
        setAnalysisStep(steps[0]);

        const interval = setInterval(() => {
            stepIndex++;
            if (stepIndex < steps.length) {
                setAnalysisStep(steps[stepIndex]);
            } else {
                clearInterval(interval);
                finalizeAnalysis();
            }
        }, 800);
    };

    const finalizeAnalysis = () => {
        // Simple mock logic to generate dynamic-looking results
        // In a real app, this would be an API call
        const jdLower = jobDescription.toLowerCase();

        // Mock keywords to look for
        const commonTechKeywords = ["react", "typescript", "javascript", "node", "aws", "python", "java", "sql", "docker", "kubernetes", "agile", "scrum", "communication", "leadership"];

        const foundInJD = commonTechKeywords.filter(k => jdLower.includes(k));

        // Randomly decide which ones are "matched" vs "missing" to simulate a real check
        // biasing towards some matches
        const matched = foundInJD.filter(() => Math.random() > 0.3);
        const missing = foundInJD.filter(k => !matched.includes(k));

        // If no keywords found, add some defaults
        if (matched.length === 0 && missing.length === 0) {
            missing.push("relevant skills", "experience");
        }

        const score = Math.floor(Math.random() * (95 - 60) + 60); // Random score between 60-95

        setMatchResult({
            score,
            missingKeywords: missing,
            matchedKeywords: matched,
            tips: [
                missing.length > 0 ? `Try to include '${missing[0]}' in your experience section.` : "Great job matching key skills!",
                "Quantify your achievements with numbers (e.g., 'Improved performance by 20%').",
                "Ensure your contact information is up to date."
            ]
        });

        setIsAnalyzing(false);
        setAnalysisStep("");
    };

    return (
        <div className="p-6 lg:p-8 max-w-5xl mx-auto space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <FileText className="h-6 w-6 text-indigo-600" />
                    Smart Resume Matcher
                </h1>
                <p className="text-slate-500 dark:text-slate-400">
                    Upload your resume and paste a job description to get an instant AI match analysis.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Input Section */}
                <div className="space-y-6">
                    <Card padding="lg">
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">1. Upload Resume</h3>
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            accept=".pdf,.doc,.docx"
                            className="hidden"
                        />

                        {!uploadedFile ? (
                            <div
                                onClick={triggerFileUpload}
                                className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-8 text-center cursor-pointer hover:border-indigo-500 dark:hover:border-indigo-500 hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-all group"
                            >
                                <div className="h-12 w-12 bg-indigo-50 dark:bg-indigo-900/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                                    <Upload className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
                                </div>
                                <p className="font-medium text-slate-900 dark:text-white">Click to upload resume</p>
                                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">PDF or DOCX (Max 5MB)</p>
                            </div>
                        ) : (
                            <div className="p-4 border border-indigo-100 bg-indigo-50 dark:bg-indigo-900/20 dark:border-indigo-900/50 rounded-lg flex items-center justify-between animate-in fade-in zoom-in-95 duration-200">
                                <div className="flex items-center gap-3 overflow-hidden">
                                    <div className="p-2 bg-white dark:bg-slate-800 rounded-lg shadow-sm shrink-0">
                                        <FileText className="h-5 w-5 text-indigo-600" />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="font-medium text-slate-900 dark:text-white truncate">{uploadedFile.name}</p>
                                        <p className="text-xs text-slate-500">{(uploadedFile.size / 1024).toFixed(1)} KB</p>
                                    </div>
                                </div>
                                <Button variant="ghost" size="sm" onClick={removeFile} className="text-slate-400 hover:text-red-500">
                                    <X className="h-4 w-4" />
                                </Button>
                            </div>
                        )}
                    </Card>

                    <Card padding="lg">
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">2. Job Description</h3>
                        <textarea
                            value={jobDescription}
                            onChange={(e) => setJobDescription(e.target.value)}
                            placeholder="Paste the full job description here..."
                            className="w-full h-64 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white resize-none"
                        />
                        <div className="mt-4 flex justify-end">
                            <Button
                                onClick={handleAnalyze}
                                disabled={isAnalyzing || !jobDescription.trim() || !uploadedFile}
                                className="w-full sm:w-auto min-w-[140px]"
                            >
                                {isAnalyzing ? (
                                    <>
                                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                        Analyzing...
                                    </>
                                ) : (
                                    <>
                                        Analyze Match
                                        <ArrowRight className="h-4 w-4 ml-2" />
                                    </>
                                )}
                            </Button>
                        </div>
                    </Card>
                </div>

                {/* Results Section */}
                <div className="space-y-6">
                    {isAnalyzing ? (
                        <Card padding="lg" className="h-full flex flex-col items-center justify-center text-center space-y-6">
                            <div className="relative">
                                <div className="h-24 w-24 rounded-full border-4 border-slate-100 dark:border-slate-800"></div>
                                <div className="absolute top-0 left-0 h-24 w-24 rounded-full border-4 border-indigo-600 border-t-transparent animate-spin"></div>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <RefreshCw className="h-8 w-8 text-indigo-600 animate-pulse" />
                                </div>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Analyzing Profile</h3>
                                <p className="text-slate-500 dark:text-slate-400 animate-pulse">{analysisStep}</p>
                            </div>
                        </Card>
                    ) : matchResult ? (
                        <Card padding="lg" className="h-full border-indigo-100 dark:border-indigo-900/50 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <div className="text-center mb-8">
                                <div className="relative inline-flex items-center justify-center">
                                    <svg className="h-32 w-32 transform -rotate-90">
                                        <circle
                                            className="text-slate-100 dark:text-slate-800"
                                            strokeWidth="8"
                                            stroke="currentColor"
                                            fill="transparent"
                                            r="58"
                                            cx="64"
                                            cy="64"
                                        />
                                        <circle
                                            className={`${matchResult.score >= 80 ? "text-emerald-500" : matchResult.score >= 60 ? "text-amber-500" : "text-red-500"
                                                } transition-all duration-1000 ease-out`}
                                            strokeWidth="8"
                                            strokeDasharray={365}
                                            strokeDashoffset={365 - (365 * matchResult.score) / 100}
                                            strokeLinecap="round"
                                            stroke="currentColor"
                                            fill="transparent"
                                            r="58"
                                            cx="64"
                                            cy="64"
                                        />
                                    </svg>
                                    <div className="absolute flex flex-col items-center">
                                        <span className="text-3xl font-bold text-slate-900 dark:text-white">{matchResult.score}%</span>
                                        <span className="text-xs text-slate-500 uppercase font-medium">Match</span>
                                    </div>
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-4">
                                    {matchResult.score >= 80 ? "Excellent Match!" : matchResult.score >= 60 ? "Good Potential" : "Low Match"}
                                </h3>
                                <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                                    Based on the job description provided.
                                </p>
                            </div>

                            <div className="space-y-6">
                                {matchResult.missingKeywords.length > 0 && (
                                    <div>
                                        <h4 className="font-semibold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                                            <AlertCircle className="h-4 w-4 text-amber-500" />
                                            Missing Keywords
                                        </h4>
                                        <div className="flex flex-wrap gap-2">
                                            {matchResult.missingKeywords.map((keyword) => (
                                                <span key={keyword} className="px-2.5 py-1 rounded-md bg-amber-50 text-amber-700 border border-amber-100 text-sm font-medium dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-900/50 capitalize">
                                                    {keyword}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {matchResult.matchedKeywords.length > 0 && (
                                    <div>
                                        <h4 className="font-semibold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                                            <CheckCircle className="h-4 w-4 text-emerald-500" />
                                            Matched Skills
                                        </h4>
                                        <div className="flex flex-wrap gap-2">
                                            {matchResult.matchedKeywords.map((keyword) => (
                                                <span key={keyword} className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-100 text-sm font-medium dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-900/50 capitalize">
                                                    {keyword}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                <div className="bg-slate-50 dark:bg-slate-900/50 rounded-lg p-4">
                                    <h4 className="font-semibold text-slate-900 dark:text-white mb-3">AI Improvement Tips</h4>
                                    <ul className="space-y-2">
                                        {matchResult.tips.map((tip, i) => (
                                            <li key={i} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                                                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-indigo-500 shrink-0"></span>
                                                {tip}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </Card>
                    ) : (
                        <div className="h-full flex items-center justify-center p-8 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50/50 dark:bg-slate-900/20 text-center">
                            <div className="max-w-xs">
                                <div className="h-16 w-16 bg-indigo-50 dark:bg-indigo-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <RefreshCw className="h-8 w-8 text-indigo-400" />
                                </div>
                                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Ready to Analyze</h3>
                                <p className="text-slate-500 dark:text-slate-400 text-sm">
                                    Upload a resume and paste a job description to see how you stack up.
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
