"use server";

import Razorpay from "razorpay";
import { auth, currentUser } from "@clerk/nextjs/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";

// Initialize Razorpay backend connector node safely
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || "rzp_test_123",
  key_secret: process.env.RAZORPAY_KEY_SECRET || "dummy_secret",
});

export async function createPaymentOrderAction(amount: number) {
  const user = await currentUser();
  // if (!user) throw new Error("User session not found on server trackers.");

  const options = {
    amount: amount * 100, // Razorpay expects Paisa thresholds filters setup
    currency: "INR",
    receipt: `receipt_saas_${Date.now()}`,
  };

  try {
    const order = await razorpay.orders.create(options);
    return { success: true, orderId: order.id, amount: order.amount };
  } catch (err) {
    console.error("Razorpay order error:", err);
    throw err;
  }
}

export async function verifyPaymentAction(data: {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
  plan: string;
}) {
  const user = await currentUser();
  const supabase = await createServerSupabaseClient();

  const { data: profile } = await supabase
    .from("profiles")
    .select("id")
    .eq("clerk_user_id", user?.id || "")
    .single();

  if (!profile) throw new Error("Profile not found supporting triggers.");

  // Insert into Payments Logs
  await supabase.from("payments").insert({
    profile_id: profile.id,
    amount: data.plan === "pro_farmer" ? 499 : 999,
    status: "success",
    razorpay_payment_id: data.razorpay_payment_id
  });

  // Update Subscription tier
  await supabase.from("subscriptions").upsert({
    profile_id: profile.id,
    plan_type: data.plan,
    status: "active",
    current_period_end: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
  });

  return { success: true };
}
