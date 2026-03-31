import { cn } from "@/lib/utils";
import React from "react";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  variant?: "default" | "dense" | "spacious";
}

export function Section({ 
  children, 
  variant = "default", 
  className,
  ...props 
}: SectionProps) {
  return (
    <section
      className={cn(
        variant === "default" && "py-12 md:py-20",
        variant === "dense" && "py-8 md:py-12",
        variant === "spacious" && "py-20 md:py-32",
        className
      )}
      {...props}
    >
      {children}
    </section>
  );
}
