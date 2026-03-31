import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Settings } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Account Settings</h1>
        <p className="text-xs text-gray-500">Manage your profile and communication preferences thresholds.</p>
      </div>

      <Card className="border-gray-100 shadow-sm h-64 flex flex-col items-center justify-center text-center">
        <CardContent className="space-y-2">
          <div className="bg-gray-50 p-4 rounded-full inline-block">
             <Settings className="h-6 w-6 text-gray-600" />
          </div>
          <p className="text-sm font-bold text-gray-900">Settings Available Soon</p>
          <p className="text-xs text-gray-400">Profile updates and API integrations are under active deployment thresholds framing layouts triggers buffers.</p>
        </CardContent>
      </Card>
    </div>
  );
}
