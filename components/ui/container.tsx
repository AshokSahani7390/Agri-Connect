import { cn } from "@/lib/utils";
import React from "react";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: "default" | "narrow" | "wide";
}

export function Container({ 
  children, 
  variant = "default", 
  className,
  ...props 
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 sm:px-6 lg:px-8",
        variant === "default" && "max-w-7xl",
        variant === "narrow" && "max-w-5xl",
        variant === "wide" && "max-w-screen-2xl",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
