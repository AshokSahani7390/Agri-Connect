"use client";

import React, { useState, useTransition } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { counterOfferAction } from "@/features/inquiries/actions";
import { toast } from "sonner";
import { PiggyBank, Package, MessageSquare } from "lucide-react";

export function CounterOfferDialog({ inquiry }: { inquiry: any }) {
  const [isPending, startTransition] = useTransition();
  const [price, setPrice] = useState(inquiry.offered_price?.toString() || "");
  const [qty, setQty] = useState(inquiry.quantity_requested?.toString() || "");
  const [msg, setMsg] = useState("");
  const [open, setOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      try {
        const res = await counterOfferAction({
          inquiry_id: inquiry.id,
          offered_price: parseFloat(price),
          quantity: parseFloat(qty),
          message: msg
        });
        if (res.success) {
          toast.success("Counter offer sent successfully! 🔄");
          setOpen(false);
        }
      } catch (err) {
        toast.error("Failed to send counter offer.");
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="w-full text-xs font-black uppercase tracking-widest rounded-xl hover:bg-gray-50 h-11 border-gray-200">
           Counter Offer
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md p-0 overflow-hidden border-0 shadow-2xl rounded-3xl">
        <div className="bg-gray-900 p-8 text-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black uppercase tracking-tight">Suggest <span className="text-green-400">Terms</span></DialogTitle>
            <DialogDescription className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mt-1">
               Revise price or quantity parameters for this procurement inquiry.
            </DialogDescription>
          </DialogHeader>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="grid grid-cols-2 gap-4">
             <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Expected Price (₹/Q)</Label>
                <div className="relative">
                   <PiggyBank className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                   <Input 
                      value={price} 
                      onChange={(e) => setPrice(e.target.value)} 
                      className="pl-10 h-12 bg-gray-50 border-gray-100 rounded-xl font-bold"
                      placeholder="9500" 
                      required 
                   />
                </div>
             </div>
             <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Available Qty (Quintals)</Label>
                <div className="relative">
                   <Package className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                   <Input 
                      value={qty} 
                      onChange={(e) => setQty(e.target.value)} 
                      className="pl-10 h-12 bg-gray-50 border-gray-100 rounded-xl font-bold"
                      placeholder="50" 
                      required 
                   />
                </div>
             </div>
          </div>

          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Reasoning / Notes</Label>
            <div className="relative">
               <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
               <Textarea 
                  value={msg} 
                  onChange={(e) => setMsg(e.target.value)} 
                  className="pl-10 h-24 bg-gray-50 border-gray-100 rounded-xl font-bold resize-none"
                  placeholder="The current market price is higher, but I can deliver within 2 days..." 
               />
            </div>
          </div>

          <DialogFooter className="pt-4 gap-4">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)} className="flex-1 h-12 text-xs font-black uppercase tracking-widest rounded-xl">
               Cancel
            </Button>
            <Button type="submit" disabled={isPending} className="flex-1 h-12 text-xs font-black uppercase tracking-widest rounded-xl bg-green-700 hover:bg-green-800 shadow-xl shadow-green-100">
               {isPending ? "Sending..." : "Submit Counter"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
