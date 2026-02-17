"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Job, MOCK_JOBS } from "@/lib/mockData";
import { useAuth } from "@/context/AuthContext";

interface Application {
    id: string;
    jobId: string;
    userId: string;
    status: "Applied" | "Screening" | "Interview" | "Rejected" | "Offer" | "Hired";
    date: string;
}

interface SavedJobRecord {
    userId: string;
    jobId: string;
}

interface JobContextType {
    jobs: Job[];
    applications: Application[];
    savedJobs: string[]; // Returns job IDs saved by the CURRENT user
    addJob: (job: Omit<Job, "id" | "postedAt" | "applicants" | "status">) => void;
    applyToJob: (jobId: string) => void;
    saveJob: (jobId: string) => void;
    isJobSaved: (jobId: string) => boolean;
    hasApplied: (jobId: string) => boolean;
    getJob: (jobId: string) => Job | undefined;
    checkAccess: (jobId: string) => { allowed: boolean; reason?: 'subscription_required' };
}

const JobContext = createContext<JobContextType | undefined>(undefined);

export function JobProvider({ children }: { children: React.ReactNode }) {
    const { user } = useAuth();
    const [jobs, setJobs] = useState<Job[]>([]);
    const [applications, setApplications] = useState<Application[]>([]);
    const [savedJobRecords, setSavedJobRecords] = useState<SavedJobRecord[]>([]);

    // Load initial data
    useEffect(() => {
        const storedJobs = localStorage.getItem("jobsstorm_jobs");
        const storedApps = localStorage.getItem("jobsstorm_applications");
        const storedSaved = localStorage.getItem("jobsstorm_saved_jobs_v2"); // Changed key for v2 schema

        if (storedJobs) {
            setJobs(JSON.parse(storedJobs));
        } else {
            setJobs(MOCK_JOBS);
            localStorage.setItem("jobsstorm_jobs", JSON.stringify(MOCK_JOBS));
        }

        if (storedApps) setApplications(JSON.parse(storedApps));

        if (storedSaved) {
            setSavedJobRecords(JSON.parse(storedSaved));
        } else {
            // Migration or fallback: check old key? 
            // For now, let's just start fresh or check if we need to migrate.
            // Ignoring migration for this prototype phase.
        }
    }, []);

    const addJob = (newJobData: Omit<Job, "id" | "postedAt" | "applicants" | "status">) => {
        const newJob: Job = {
            ...newJobData,
            id: Math.random().toString(36).substr(2, 9),
            postedAt: "Just now",
            applicants: 0,
            status: "Active",
        };

        const updatedJobs = [newJob, ...jobs];
        setJobs(updatedJobs);
        localStorage.setItem("jobsstorm_jobs", JSON.stringify(updatedJobs));
    };

    const applyToJob = (jobId: string) => {
        if (!user) return;

        const newApplication: Application = {
            id: Math.random().toString(36).substr(2, 9),
            jobId,
            userId: user.id,
            status: "Applied",
            date: new Date().toISOString(),
        };

        const updatedApps = [...applications, newApplication];
        setApplications(updatedApps);
        localStorage.setItem("jobsstorm_applications", JSON.stringify(updatedApps));

        // Update job applicant count
        const updatedJobs = jobs.map(job =>
            job.id === jobId ? { ...job, applicants: job.applicants + 1 } : job
        );
        setJobs(updatedJobs);
        localStorage.setItem("jobsstorm_jobs", JSON.stringify(updatedJobs));
    };

    const saveJob = (jobId: string) => {
        if (!user) return;

        const isSaved = savedJobRecords.some(r => r.userId === user.id && r.jobId === jobId);
        let updatedRecords;

        if (isSaved) {
            updatedRecords = savedJobRecords.filter(r => !(r.userId === user.id && r.jobId === jobId));
        } else {
            updatedRecords = [...savedJobRecords, { userId: user.id, jobId }];
        }

        setSavedJobRecords(updatedRecords);
        localStorage.setItem("jobsstorm_saved_jobs_v2", JSON.stringify(updatedRecords));
    };

    const isJobSaved = (jobId: string) => {
        if (!user) return false;
        return savedJobRecords.some(r => r.userId === user.id && r.jobId === jobId);
    };

    const hasApplied = (jobId: string) => {
        if (!user) return false;
        return applications.some(app => app.jobId === jobId && app.userId === user.id);
    };

    const getJob = (jobId: string) => jobs.find(j => j.id === jobId);

    const checkAccess = (jobId: string): { allowed: boolean; reason?: 'subscription_required' } => {
        const job = getJob(jobId);
        if (!job) return { allowed: false }; // Should not happen usually

        // 1. India Jobs are FREE for everyone
        if (job.region === 'India') {
            return { allowed: true };
        }

        // 2. Foreign Jobs (Middle East, Europe, Asia) require PREMIUM Subscription
        if (user?.subscriptionStatus === 'active') {
            return { allowed: true };
        }

        // 3. Otherwise, block access
        return { allowed: false, reason: 'subscription_required' };
    };

    // Derived state for the current user
    const userSavedJobs = user
        ? savedJobRecords.filter(r => r.userId === user.id).map(r => r.jobId)
        : [];

    return (
        <JobContext.Provider value={{
            jobs,
            applications,
            savedJobs: userSavedJobs,
            addJob,
            applyToJob,
            saveJob,
            isJobSaved,
            hasApplied,
            getJob,
            checkAccess
        }}>
            {children}
        </JobContext.Provider>
    );
}

export function useJobs() {
    const context = useContext(JobContext);
    if (context === undefined) {
        throw new Error("useJobs must be used within a JobProvider");
    }
    return context;
}
