"use client";

import HeroSection from "@/components/public/HeroSection";
import CompanyTicker from "@/components/public/CompanyTicker";
import IndustryGrid from "@/components/public/IndustryGrid";
import FeaturedJobs from "@/components/public/FeaturedJobs";
import TopCompanies from "@/components/public/TopCompanies";
import DualCTA from "@/components/public/DualCTA";
import MobileAppCTA from "@/components/public/MobileAppCTA";

export default function LandingPage() {
    return (
        <>
            <HeroSection />
            <CompanyTicker />
            <IndustryGrid />
            <FeaturedJobs />
            <TopCompanies />
            <DualCTA />
            <MobileAppCTA />
        </>
    );
}
