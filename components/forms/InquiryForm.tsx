"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { createInquiryAction } from "@/features/inquiries/actions";
import { useRouter } from "next/navigation";

interface InquiryFormProps {
  listingId: string;
}

export function InquiryForm({ listingId }: InquiryFormProps) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      message: "",
      offered_price: "",
      quantity_requested: "",
    }
  });

  const onSubmit = async (values: any) => {
    setLoading(true);
    try {
      const res = await createInquiryAction({
        listing_id: listingId,
        message: values.message,
        offered_price: values.offered_price ? Number(values.offered_price) : undefined,
        quantity_requested: values.quantity_requested ? Number(values.quantity_requested) : undefined,
      });
      if (res.success) router.push(res.redirect);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 pt-2">
      <div>
        <Label className="text-xs">Message / Terms</Label>
        <Textarea 
          {...register("message")} 
          placeholder="I want to buy this batch. Please provide freight options frames..." 
          required 
          className="text-xs focus-visible:ring-green-600"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label className="text-xs">Offered Price (Optional)</Label>
          <Input 
            type="number" 
            {...register("offered_price")} 
            placeholder="50" 
            className="h-8 text-xs focus-visible:ring-green-600"
          />
        </div>
        <div>
          <Label className="text-xs">Quantity (Optional)</Label>
          <Input 
            type="number" 
            {...register("quantity_requested")} 
            placeholder="500" 
            className="h-8 text-xs focus-visible:ring-green-600"
          />
        </div>
      </div>

      <Button type="submit" className="w-full bg-green-700 hover:bg-green-800 h-9 text-xs" disabled={loading}>
        {loading ? "Sending..." : "Submit Inquiry"}
      </Button>
    </form>
  );
}
