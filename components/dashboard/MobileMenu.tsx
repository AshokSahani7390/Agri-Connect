"use client";

import React from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { SidebarContents } from "./Sidebar";

export function MobileMenu() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <button className="p-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-neutral-900 md:hidden flex items-center justify-center mr-2">
          <Menu className="h-5 w-5" />
        </button>
      </SheetTrigger>
      <SheetContent side="left" className="p-0 w-64 bg-white dark:bg-neutral-950 flex flex-col h-full border-r border-gray-100 dark:border-gray-900">
         <SidebarContents />
      </SheetContent>
    </Sheet>
  );
}
