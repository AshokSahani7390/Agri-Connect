import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart } from "lucide-react";

export default function SavedPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Saved Listings</h1>
        <p className="text-xs text-gray-500">Track and secure your saved supply sources thresholds safeguards.</p>
      </div>

      <Card className="border-gray-100 shadow-sm h-64 flex flex-col items-center justify-center text-center">
        <CardContent className="space-y-2">
          <div className="bg-red-50 p-4 rounded-full inline-block">
             <Heart className="h-6 w-6 text-red-600" />
          </div>
          <p className="text-sm font-bold text-gray-900">No Saved Listings</p>
          <p className="text-xs text-gray-400">Items you heart on Search will appear here for quick access thresholds.</p>
        </CardContent>
      </Card>
    </div>
  );
}
