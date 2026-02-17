"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export type UserRole = "candidate" | "company" | "admin";
export type SubscriptionStatus = "none" | "pending" | "active";
export type SubscriptionPlan = "6m" | "1y" | null;

export interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    avatar?: string;
    subscriptionStatus?: SubscriptionStatus;
    plan?: SubscriptionPlan;
}

export interface SubscriptionRequest {
    id: string;
    userId: string;
    userName: string;
    userEmail: string;
    plan: "6m" | "1y";
    status: "pending" | "approved" | "rejected";
    date: string;
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    login: (role: UserRole, email: string, name?: string) => void;
    logout: () => void;
    requestSubscription: (plan: "6m" | "1y") => void;
    approveSubscription: (requestId: string) => void;
    rejectSubscription: (requestId: string) => void;
    subscriptionRequests: SubscriptionRequest[];
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [subscriptionRequests, setSubscriptionRequests] = useState<SubscriptionRequest[]>([]);
    const router = useRouter();

    useEffect(() => {
        // Check local storage for persisted session
        const storedUser = localStorage.getItem("jobsstorm_user");
        const storedRequests = localStorage.getItem("jobsstorm_requests");

        if (storedUser) {
            try {
                setUser(JSON.parse(storedUser));
            } catch (error) {
                console.error("Failed to parse user from local storage", error);
                localStorage.removeItem("jobsstorm_user");
            }
        }

        if (storedRequests) {
            try {
                setSubscriptionRequests(JSON.parse(storedRequests));
            } catch (error) {
                console.error("Failed to parse requests", error);
            }
        }
    }, []);

    const login = (role: UserRole, email: string, name?: string) => {
        // Mock login logic
        // Use deterministic ID based on email for persistence testing
        const deterministicId = "user_" + email.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();

        const mockUser: User = {
            id: deterministicId,
            name: name || email.split("@")[0],
            email,
            role,
            avatar: `https://ui-avatars.com/api/?name=${name || email.split("@")[0]}&background=random`,
            subscriptionStatus: "none",
            plan: null,
        };

        // Check if there's an existing request for this user to restore status (Mock persistence)
        const existingRequest = subscriptionRequests.find(r => r.userEmail === email && r.status === 'approved');
        if (existingRequest) {
            mockUser.subscriptionStatus = 'active';
            mockUser.plan = existingRequest.plan;
        } else {
            const pendingRequest = subscriptionRequests.find(r => r.userEmail === email && r.status === 'pending');
            if (pendingRequest) {
                mockUser.subscriptionStatus = 'pending';
                mockUser.plan = pendingRequest.plan;
            }
        }

        setUser(mockUser);
        localStorage.setItem("jobsstorm_user", JSON.stringify(mockUser));

        // Route to appropriate dashboard
        if (role === "candidate") router.push("/candidate/dashboard");
        else if (role === "company") router.push("/company/dashboard");
        else if (role === "admin") router.push("/admin/dashboard");
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("jobsstorm_user");
        router.push("/");
    };

    const requestSubscription = (plan: "6m" | "1y") => {
        if (!user) return;

        const newRequest: SubscriptionRequest = {
            id: Math.random().toString(36).substr(2, 9),
            userId: user.id,
            userName: user.name,
            userEmail: user.email,
            plan,
            status: "pending",
            date: new Date().toISOString(),
        };

        const updatedRequests = [...subscriptionRequests, newRequest];
        setSubscriptionRequests(updatedRequests);
        localStorage.setItem("jobsstorm_requests", JSON.stringify(updatedRequests));

        // Update local user state
        const updatedUser = { ...user, subscriptionStatus: "pending" as SubscriptionStatus, plan };
        setUser(updatedUser);
        localStorage.setItem("jobsstorm_user", JSON.stringify(updatedUser));
    };

    const approveSubscription = (requestId: string) => {
        const updatedRequests = subscriptionRequests.map(req =>
            req.id === requestId ? { ...req, status: "approved" as const } : req
        );
        setSubscriptionRequests(updatedRequests);
        localStorage.setItem("jobsstorm_requests", JSON.stringify(updatedRequests));

        // If the current logged in user is the one being approved (unlikely for admin, but for testing)
        // In a real app, the user would get updated on next fetch. Here we rely on the admin seeing the change.
    };

    const rejectSubscription = (requestId: string) => {
        const updatedRequests = subscriptionRequests.map(req =>
            req.id === requestId ? { ...req, status: "rejected" as const } : req
        );
        setSubscriptionRequests(updatedRequests);
        localStorage.setItem("jobsstorm_requests", JSON.stringify(updatedRequests));
    };

    return (
        <AuthContext.Provider value={{
            user,
            isAuthenticated: !!user,
            login,
            logout,
            requestSubscription,
            approveSubscription,
            rejectSubscription,
            subscriptionRequests
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
