"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  ListOrdered, 
  MessageSquare, 
  BarChart3, 
  Settings, 
  Leaf,
  Search,
  Heart,
  Sparkles,
  User,
  BookOpen
} from "lucide-react";

import { UpgradeButton } from "@/components/dashboard/UpgradeButton";

const FARMER_LINKS = [
  { label: "Overview", href: "/farmer", icon: LayoutDashboard },
  { label: "My Listings", href: "/farmer/listings", icon: ListOrdered },
  { label: "Crop Doctor", href: "/farmer/diagnose", icon: Sparkles },
  { label: "Smart Profile", href: "/farmer/profile", icon: User },
  { label: "Gov Schemes", href: "/farmer/schemes", icon: BookOpen },
  { label: "Inquiries", href: "/farmer/inquiries", icon: MessageSquare },
  { label: "Analytics", href: "/farmer/analytics", icon: BarChart3 },
  { label: "Settings", href: "/farmer/settings", icon: Settings },
];

const BUYER_LINKS = [
  { label: "Overview", href: "/buyer", icon: LayoutDashboard },
  { label: "Search Crops", href: "/buyer/search", icon: Search },
  { label: "My Inquiries", href: "/buyer/inquiries", icon: MessageSquare },
  { label: "Saved", href: "/buyer/saved", icon: Heart },
  { label: "Settings", href: "/buyer/settings", icon: Settings },
];

export function SidebarContents() {
  const pathname = usePathname();
  const isBuyer = pathname.startsWith("/buyer");
  const links = isBuyer ? BUYER_LINKS : FARMER_LINKS;

  return (
    <>
      <div className="p-6 border-b border-gray-100 dark:border-gray-900 flex items-center space-x-2">
        <Leaf className="h-6 w-6 text-green-700" />
        <span className="text-lg font-bold tracking-tight text-gray-900 dark:text-gray-100">
          Agri<span className="text-green-700">Connect</span>
        </span>
      </div>

      <nav className="flex-grow p-4 space-y-1">
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors w-full",
                isActive 
                  ? "bg-green-50 text-green-700 font-bold dark:bg-green-950/50" 
                  : "text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-neutral-900"
              )}
            >
              <link.icon className={cn("h-5 w-5", isActive ? "text-green-700" : "text-gray-400")} />
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-100 dark:border-gray-900">
        <div className="bg-green-50 dark:bg-green-950/30 p-4 rounded-xl">
          <p className="text-xs font-bold text-green-800 dark:text-green-400">Upgrade to Pro</p>
          <p className="text-[11px] text-green-700 dark:text-green-500 mt-1">Unlock AI analytics demands heatmaps.</p>
          <UpgradeButton />
        </div>
      </div>
    </>
  );
}

export function Sidebar() {
  return (
    <aside className="w-64 bg-white dark:bg-neutral-950 border-r border-gray-100 dark:border-gray-900 hidden md:flex flex-col h-screen fixed top-0 left-0 z-30">
      <SidebarContents />
    </aside>
  );
}
