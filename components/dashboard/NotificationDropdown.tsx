"use client";

import React, { useEffect, useState } from "react";
import { 
  DropdownMenu, 
  DropdownMenuTrigger, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator 
} from "@/components/ui/dropdown-menu";
import { Bell, AlertCircle } from "lucide-react";
import { createClerkSupabaseClient } from "@/lib/supabase/client";
import { useAuth } from "@clerk/nextjs";

export function NotificationDropdown() {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const { getToken } = useAuth();

  useEffect(() => {
    const loadNotifications = async () => {
      const token = await getToken({ template: "supabase" });
      const supabase = createClerkSupabaseClient(token || undefined);

      // 1. Fetch existing
      const { data } = await supabase
        .from("notifications")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(5);

      if (data) {
        setNotifications(data);
        setUnreadCount(data.filter((n: any) => !n.read).length);
      }

      // 2. Realtime listener setup triggers locks setup triggers safely triggers
      const channel = supabase
        .channel("public:notifications")
        .on("postgres_changes", { event: "INSERT", schema: "public", table: "notifications" }, (payload) => {
          setNotifications((prev) => [payload.new, ...prev.slice(0, 4)]);
          setUnreadCount((c) => c + 1);
        })
        .subscribe();

      return () => {
         supabase.removeChannel(channel);
      };
    };

    loadNotifications();
  }, [getToken]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="relative p-2 rounded-full hover:bg-gray-50 dark:hover:bg-neutral-900 text-gray-500">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 bg-red-500 rounded-full" />}
        </button>
      </DropdownMenuTrigger>
      
      <DropdownMenuContent align="end" className="w-72 border-gray-100 dark:border-gray-900 p-2 shadow-lg">
        <DropdownMenuLabel className="text-xs font-bold text-gray-900 dark:text-gray-100 px-2 py-1.5">
          Notifications
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        
        {notifications.length === 0 ? (
          <div className="p-4 text-center text-xs text-gray-400">
             No recent activity logs.
          </div>
        ) : (
          <div className="space-y-1">
            {notifications.map((n: any) => (
              <DropdownMenuItem key={n.id} className="flex items-start space-x-2 p-2 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-neutral-900">
                 <AlertCircle className="h-4 w-4 mt-0.5 text-blue-500" />
                 <div>
                    <p className="text-xs font-bold text-gray-900 dark:text-gray-100">{n.title}</p>
                    <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5 leading-relaxed">{n.message}</p>
                 </div>
              </DropdownMenuItem>
            ))}
          </div>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
