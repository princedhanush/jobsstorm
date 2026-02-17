export interface Job {
    id: string;
    title: string;
    company: string;
    companyId: string;
    location: string;
    region: "India" | "Middle East" | "Europe" | "Asia"; // Added region field
    type: "Full-time" | "Part-time" | "Contract" | "Internship";
    salary: string;
    postedAt: string;
    description: string;
    requirements: string[];
    benefits: string[];
    tags: string[];
    status: "Active" | "Closed" | "Pending";
    applicants: number;
    logo: string;
}

export const MOCK_CATEGORIES = [
    { id: "tech", name: "Technology", count: 450, icon: "Code" },
    { id: "design", name: "Design", count: 120, icon: "Palette" },
    { id: "marketing", name: "Marketing", count: 200, icon: "Megaphone" },
    { id: "finance", name: "Finance", count: 80, icon: "DollarSign" },
    { id: "health", name: "Health", count: 150, icon: "Heart" },
    { id: "education", name: "Education", count: 60, icon: "Book" },
];

export const MOCK_JOBS: Job[] = [
    {
        id: "1",
        title: "Senior Frontend Engineer",
        company: "TechCorp",
        companyId: "comp1",
        location: "Bangalore, India",
        region: "India",
        type: "Full-time",
        salary: "₹25L - ₹40L",
        postedAt: "2 days ago",
        description: "We are looking for an experienced Frontend Engineer to join our team. You will be responsible for building high-quality, scalable web applications using React and TypeScript.",
        requirements: ["5+ years of experience with React", "Strong TypeScript skills", "Experience with Next.js", "Knowledge of modern CSS"],
        benefits: ["Remote work", "Health insurance", "PF & Gratuity", "Unlimited PTO"],
        tags: ["React", "TypeScript", "Next.js"],
        status: "Active",
        applicants: 12,
        logo: "https://ui-avatars.com/api/?name=TechCorp&background=6366f1&color=fff"
    },
    {
        id: "2",
        title: "Product Designer",
        company: "DesignStudio",
        companyId: "comp2",
        location: "Dubai, UAE",
        region: "Middle East",
        type: "Full-time",
        salary: "$100k - $140k",
        postedAt: "1 day ago",
        description: "Join our award-winning design team to create beautiful and intuitive user experiences. You will work closely with product managers and engineers.",
        requirements: ["3+ years of product design experience", "Proficiency in Figma", "Strong portfolio", "User research skills"],
        benefits: ["Tax-free salary", "Health & Wellness", "Annual retreat"],
        tags: ["Figma", "UI/UX", "Prototyping"],
        status: "Active",
        applicants: 45,
        logo: "https://ui-avatars.com/api/?name=DesignStudio&background=ec4899&color=fff"
    },
    {
        id: "3",
        title: "Backend Developer",
        company: "DataSystems",
        companyId: "comp3",
        location: "London, UK",
        region: "Europe",
        type: "Contract",
        salary: "£500/day",
        postedAt: "5 hours ago",
        description: "Building scalable APIs and microservices for our data processing platform. You should have experience with Node.js and PostgreSQL.",
        requirements: ["Strong Node.js experience", "PostgreSQL optimization", "AWS knowledge", "Microservices architecture"],
        benefits: ["Flexible hours", "Remote options"],
        tags: ["Node.js", "PostgreSQL", "AWS"],
        status: "Active",
        applicants: 8,
        logo: "https://ui-avatars.com/api/?name=DataSystems&background=10b981&color=fff"
    },
    {
        id: "4",
        title: "Marketing Manager",
        company: "GrowthCo",
        companyId: "comp4",
        location: "Singapore",
        region: "Asia",
        type: "Full-time",
        salary: "$90k - $120k",
        postedAt: "3 days ago",
        description: "Lead our marketing initiatives and drive growth. You will oversee content strategy, social media, and paid campaigns.",
        requirements: ["5+ years in digital marketing", "Experience with SEO/SEM", "Leadership skills", "Data-driven mindset"],
        benefits: ["Performance bonuses", "Stock options", "Gym membership"],
        tags: ["Marketing", "SEO", "Growth"],
        status: "Active",
        applicants: 24,
        logo: "https://ui-avatars.com/api/?name=GrowthCo&background=f59e0b&color=fff"
    },
    {
        id: "5",
        title: "DevOps Engineer",
        company: "CloudScale",
        companyId: "comp5",
        location: "Remote (EU Timezone)",
        region: "Europe",
        type: "Full-time",
        salary: "€80k - €100k",
        postedAt: "1 week ago",
        description: "Manage our cloud infrastructure and CI/CD pipelines. Ensure high availability and security of our services.",
        requirements: ["Experience with Kubernetes", "Terraform expertise", "CI/CD (Jenkins/GitLab)", "Python/Go scripting"],
        benefits: ["Remote first", "Home office stipend", "Conference budget"],
        tags: ["DevOps", "Kubernetes", "AWS"],
        status: "Active",
        applicants: 6,
        logo: "https://ui-avatars.com/api/?name=CloudScale&background=8b5cf6&color=fff"
    }
];

export const MOCK_CANDIDATES = [
    {
        id: "c1",
        name: "Alex Johnson",
        headline: "Senior React Developer",
        location: "San Francisco, CA",
        skills: ["React", "Node.js", "TypeScript"],
        experience: "5 years",
        avatar: "https://ui-avatars.com/api/?name=Alex+Johnson&background=random"
    },
    {
        id: "c2",
        name: "Sarah Lee",
        headline: "UX Researcher & Designer",
        location: "Berlin, Germany",
        skills: ["User Research", "Figma", "Wireframing"],
        experience: "3 years",
        avatar: "https://ui-avatars.com/api/?name=Sarah+Lee&background=random"
    },
];
