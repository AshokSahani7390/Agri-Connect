"use server";

import { createServerSupabaseClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function updateFarmerProfile(profileId: string, data: any) {
  const supabase = await createServerSupabaseClient();

  // Update farmer_profiles table
  const { error: profileError } = await supabase
    .from("farmer_profiles")
    .upsert({
      profile_id: profileId,
      farm_name: data.farm_name,
      location_state: data.location_state,
      location_district: data.location_district,
      village: data.village,
      land_size: data.land_size,
      farming_type: data.farming_type,
      crops_grown: data.crops_grown,
      bio: data.bio,
    });

  if (profileError) {
    console.error("Error updating farmer profile:", profileError);
    return { error: profileError.message };
  }

  revalidatePath("/farmer/profile");
  return { success: true };
}

export async function addCropHistory(profileId: string, entry: any) {
    const supabase = await createServerSupabaseClient();
    
    // Check if table crop_history exists (assuming it will be created)
    const { error } = await supabase
        .from("crop_history")
        .insert({
            profile_id: profileId,
            crop_name: entry.crop_name,
            season: entry.season,
            yield: entry.yield,
            area: entry.area,
            year: entry.year
        });

    if (error) {
        console.error("Error adding crop history:", error);
        return { error: error.message };
    }

    revalidatePath("/farmer/profile");
    return { success: true };
}
