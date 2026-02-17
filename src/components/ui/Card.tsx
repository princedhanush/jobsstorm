import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    className?: string;
    variant?: "default" | "glass" | "outline" | "flat";
    padding?: "none" | "sm" | "md" | "lg";
}

export const Card = ({
    children,
    className = "",
    variant = "default",
    padding = "md",
    ...props
}: CardProps) => {
    const baseStyles = "rounded-xl transition-all duration-200";

    const variants = {
        default: "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md",
        glass: "glass-panel",
        outline: "border border-slate-200 dark:border-slate-700 bg-transparent",
        flat: "bg-slate-50 dark:bg-slate-900 border-none",
    };

    const paddings = {
        none: "",
        sm: "p-4",
        md: "p-6",
        lg: "p-8",
    };

    return (
        <div
            className={`${baseStyles} ${variants[variant]} ${paddings[padding]} ${className}`}
            {...props}
        >
            {children}
        </div>
    );
};
