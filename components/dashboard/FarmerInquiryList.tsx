"use client";

import React, { useTransition } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, X, Clock, MessageSquare, Tag, HandCoins, Package } from "lucide-react";
import { acceptInquiryAction, rejectInquiryAction } from "@/features/inquiries/actions";
import { toast } from "sonner";
import { formatDistanceToNow } from "date-fns";

import { CounterOfferDialog } from "./CounterOfferDialog";

export function FarmerInquiryList({ inquiries }: { inquiries: any[] }) {
  const [isPending, startTransition] = useTransition();

  const handleAccept = (id: string) => {
    startTransition(async () => {
      try {
        await acceptInquiryAction(id);
        toast.success("Inquiry accepted! Protocol updated.");
      } catch (err) {
        toast.error("Failed to accept. Network error thresholds.");
      }
    });
  };

  const handleReject = (id: string) => {
    startTransition(async () => {
      try {
        await rejectInquiryAction(id);
        toast.success("Inquiry declined.");
      } catch (err) {
        toast.error("Failed to reject.");
      }
    });
  };

  if (inquiries.length === 0) {
    return (
      <Card className="border-gray-100 shadow-sm rounded-3xl bg-gray-50/30">
        <CardContent className="h-64 flex flex-col items-center justify-center space-y-3">
          <div className="h-12 w-12 bg-white rounded-full flex items-center justify-center text-gray-300 shadow-sm">
             <MessageSquare className="h-6 w-6" />
          </div>
          <p className="text-sm font-bold text-gray-500">No active inquiries found yet.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6">
      {inquiries.map((inquiry) => (
        <Card key={inquiry.id} className="border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 rounded-3xl overflow-hidden group">
          <CardContent className="p-0 flex flex-col md:flex-row items-stretch">
             {/* Inquiry Details side */}
             <div className="p-8 flex-1 space-y-6">
                <div className="flex items-center justify-between">
                   <div className="flex items-center space-x-3">
                      <div className="h-10 w-10 rounded-2xl bg-green-50 flex items-center justify-center text-green-800 font-bold shadow-inner">
                         {inquiry.profiles?.full_name?.charAt(0) || "B"}
                      </div>
                      <div>
                         <p className="text-sm font-black text-gray-900 leading-none">{inquiry.profiles?.full_name || "Verified Buyer"}</p>
                         <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">Direct Procurement Interest</p>
                      </div>
                   </div>
                   <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      inquiry.status === "pending" ? "bg-amber-50 text-amber-800 border border-amber-100" :
                      inquiry.status === "accepted" ? "bg-green-50 text-green-800 border border-green-100" : 
                      inquiry.status === "responded" ? "bg-blue-50 text-blue-800 border border-blue-100" :
                      "bg-red-50 text-red-800 border border-red-100"
                   }`}>
                      {inquiry.status}
                   </div>
                </div>

                <div className="bg-gray-50/50 p-6 rounded-2xl border border-gray-100 relative">
                   <div className="absolute -top-3 left-6 flex space-x-2">
                       <span className="bg-white px-2 py-0.5 rounded-md border border-gray-100 text-[9px] font-black uppercase text-gray-400">Attached Message</span>
                   </div>
                   <p className="text-sm text-gray-600 leading-relaxed italic">"{inquiry.message || "No specific procurement notes attached."}"</p>
                </div>

                <div className="flex flex-wrap items-center gap-6 pt-2">
                   <div className="flex items-center space-x-2">
                      <Package className="h-4 w-4 text-gray-300" />
                      <span className="text-xs text-gray-500 font-medium">Batch: <strong className="text-gray-900">{inquiry.crop_listings?.title}</strong></span>
                   </div>
                   <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-gray-300" />
                      <span className="text-xs text-gray-400">{formatDistanceToNow(new Date(inquiry.created_at))} ago</span>
                   </div>
                </div>
             </div>

             {/* Action Side */}
             <div className="md:w-64 bg-gray-50/30 border-l border-gray-100 p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                   <div className="space-y-1">
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Offered Price</p>
                      <p className="text-3xl font-black text-green-800">₹{inquiry.offered_price || "--"}</p>
                   </div>
                   <div className="space-y-1">
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Requested Qty</p>
                      <p className="text-base font-bold text-gray-900">{inquiry.quantity_requested || "--"} Quintals</p>
                   </div>
                </div>

                {(inquiry.status === "pending" || inquiry.status === "responded") && (
                   <div className="flex flex-col space-y-2 pt-4 border-t border-gray-100">
                      <Button 
                        disabled={isPending || inquiry.status === "responded"}
                        onClick={() => handleAccept(inquiry.id)}
                        className="w-full bg-green-700 hover:bg-green-800 h-11 text-xs font-black uppercase tracking-widest rounded-xl shadow-lg shadow-green-100 disabled:opacity-50"
                      >
                         {inquiry.status === "responded" ? "Pending Buyer Review" : "Accept Order"}
                      </Button>
                      
                      {inquiry.status === "pending" && (
                         <>
                            <CounterOfferDialog inquiry={inquiry} />
                            <Button 
                              disabled={isPending}
                              onClick={() => handleReject(inquiry.id)}
                              variant="ghost" 
                              className="w-full h-11 text-xs font-black uppercase tracking-widest text-red-500 hover:bg-red-50 rounded-xl"
                            >
                               Decline
                            </Button>
                         </>
                      )}
                   </div>
                )}
             </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
