"use client";

import React from "react";
import { UserButton } from "@clerk/nextjs";
import { Bell, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { NotificationDropdown } from "@/components/dashboard/NotificationDropdown";
import { MobileMenu } from "@/components/dashboard/MobileMenu";

export function Header() {
  return (
    <header className="h-16 bg-white dark:bg-neutral-950 border-b border-gray-100 dark:border-gray-900 fixed top-0 right-0 md:left-64 left-0 z-20 flex items-center justify-between px-4 md:px-6">
      <div className="flex items-center space-x-1 relative">
        <MobileMenu />
        <div className="relative w-48 md:w-64">
           <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
           <Input 
             placeholder="Search..." 
             className="pl-9 h-9 text-sm border-gray-100 dark:border-gray-800 focus-visible:ring-green-600" 
           />
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <NotificationDropdown />
        
        <div className="border-l border-gray-200 dark:border-gray-800 h-5" />

        <UserButton 
          appearance={{
            elements: {
              avatarBox: "h-8 w-8"
            }
          }} 
        />
      </div>
    </header>
  );
}
