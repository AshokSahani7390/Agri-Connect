import React from "react";
import { Container } from "@/components/ui/container";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { OnboardingForm } from "@/components/forms/OnboardingForm";
import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export default async function OnboardingPage() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const supabase = await createServerSupabaseClient();
  
  // Check if profile already exists
  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("clerk_user_id", userId)
    .single();

  if (profile?.role) {
    redirect(`/${profile.role}`);
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6 bg-gradient-to-br from-green-50 to-white">
      <Container className="max-w-2xl">
        <div className="text-center mb-8 space-y-2">
            <h1 className="text-4xl font-black text-gray-900 tracking-tight">Welcome to AgriConnect</h1>
            <p className="text-gray-500 font-medium">Configure your professional identity to begin secure direct trade.</p>
        </div>

        <Card className="border-none shadow-2xl rounded-[2.5rem] overflow-hidden">
          <CardHeader className="p-10 pb-2 text-center">
            <CardTitle className="text-xl font-bold uppercase tracking-widest text-gray-400">Identity Selection</CardTitle>
          </CardHeader>
          <CardContent className="p-10 pt-4">
             <OnboardingForm />
          </CardContent>
        </Card>
      </Container>
    </div>
  );
}
