"use client";

import React, { useState } from "react";
import Script from "next/script";
import { Button } from "@/components/ui/button";
import { createPaymentOrderAction, verifyPaymentAction } from "@/features/payments/actions";

declare global {
  interface Window {
    Razorpay: any;
  }
}

export function UpgradeButton({ plan = "pro_farmer" }: { plan?: string }) {
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    setLoading(true);
    try {
      const amount = plan === "pro_farmer" ? 499 : 999;
      const res = await createPaymentOrderAction(amount);

      if (!res.success) throw new Error("Failed to create Razorpay Order ID.");

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_test_123",
        amount: res.amount,
        currency: "INR",
        name: "AgriConnect Pro",
        description: "Unlock Analytics Heatmaps",
        order_id: res.orderId,
        handler: async function (response: any) {
           await verifyPaymentAction({
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
              plan: plan
           });
           alert("SaaS Upgrade Successful! 🎉 Check your dashboard.");
        },
        theme: {
          color: "#15803d",
        },
      };

      const rzp1 = new window.Razorpay(options);
      rzp1.open();
    } catch (err) {
      console.error("Payment setup fail:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      <Button 
        onClick={handleCheckout} 
        disabled={loading} 
        className="w-full bg-green-700 hover:bg-green-800 text-xs mt-2 h-8"
      >
        {loading ? "Processing..." : "Upgrade to Pro"}
      </Button>
    </>
  );
}
