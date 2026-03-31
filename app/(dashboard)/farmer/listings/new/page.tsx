"use client";
 
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { useAuth } from "@clerk/nextjs";
import { createClerkSupabaseClient } from "@/lib/supabase/client";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { createListingAction } from "@/features/listings/actions";
import { ArrowLeft, Camera, X } from "lucide-react";
import Link from "next/link";
 
export default function NewListingPage() {
  const [loading, setLoading] = useState(false);
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const { getToken } = useAuth();
  const router = useRouter();
 
  const { register, handleSubmit, control, formState: { errors } } = useForm({
    defaultValues: {
      title: "",
      crop_type: "",
      variety: "",
      expected_price: "",
      quantity: "",
      unit: "Kg",
      location: "",
      description: "",
      min_order_quantity: "1",
    },
  });
 
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setSelectedImages((prev) => [...prev, ...files]);
    }
  };
 
  const removeImage = (index: number) => {
    setSelectedImages((prev) => prev.filter((_, i) => i !== index));
  };
 
  const uploadImages = async () => {
    const token = await getToken({ template: "supabase" });
    const supabase = createClerkSupabaseClient(token!);
    
    const uploadPromises = selectedImages.map(async (file) => {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `listings/${fileName}`;
 
      const { data, error } = await supabase.storage
        .from('agriconnect-bucket') // Adjusted to project bucket name thresholds
        .upload(filePath, file);
 
      if (error) {
        console.error("Upload error:", error);
        return null;
      }
 
      const { data: { publicUrl } } = supabase.storage
        .from('agriconnect-bucket')
        .getPublicUrl(filePath);
 
      return publicUrl;
    });
 
    const results = await Promise.all(uploadPromises);
    return results.filter((url): url is string => url !== null);
  };
 
  const onSubmit = async (values: any) => {
    setLoading(true);
    try {
      // 1. Upload Images
      const imageUrls = await uploadImages();
 
      // 2. Create Listing
      const res = await createListingAction({
        ...values,
        title: values.title || `${values.crop_type} ${values.variety || ""}`,
        expected_price: Number(values.expected_price),
        quantity: Number(values.quantity),
        min_order_quantity: Number(values.min_order_quantity),
        unit: values.unit || "Kg",
        images: imageUrls,
      });
      
      if (res.success) router.push(res.redirect);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
 
  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-20">
      <div className="flex items-center space-x-2">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/farmer/listings">
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Listings
          </Link>
        </Button>
      </div>
 
      <Card className="border-gray-100 shadow-sm">
        <CardHeader>
          <CardTitle className="text-xl font-bold">Create New Crop Listing</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Image Upload Section */}
            <div className="space-y-4">
              <Label className="text-sm font-bold text-gray-700">Crop Images</Label>
              <div className="grid grid-cols-3 gap-4">
                {selectedImages.map((file, index) => (
                  <div key={index} className="relative aspect-square rounded-xl overflow-hidden group border border-gray-100">
                    <img 
                      src={URL.createObjectURL(file)} 
                      alt={`Preview ${index}`} 
                      className="w-full h-full object-cover" 
                    />
                    <button 
                      type="button" 
                      onClick={() => removeImage(index)}
                      className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
                
                {selectedImages.length < 5 && (
                  <label className="aspect-square border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-green-600/50 hover:bg-green-50 transition-all group">
                    <Camera className="h-6 w-6 text-gray-400 group-hover:text-green-700 mb-1" />
                    <span className="text-[10px] font-bold text-gray-500 uppercase">Add Photo</span>
                    <input type="file" multiple accept="image/*" className="hidden" onChange={handleImageChange} />
                  </label>
                )}
              </div>
            </div>
 
            <div className="space-y-4">
              <div>
                <Label>Listing Title</Label>
                <Input {...register("title")} placeholder="Fresh Organic Tomatoes" required />
              </div>
 
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Crop Type</Label>
                  <Input {...register("crop_type")} placeholder="Tomato, Wheat, Rice" required />
                </div>
                <div>
                  <Label>Variety (Optional)</Label>
                  <Input {...register("variety")} placeholder="Hybrid, Basmati" />
                </div>
              </div>
 
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Expected Price (Per Unit)</Label>
                  <Input type="number" {...register("expected_price")} placeholder="50" required />
                </div>
                <div>
                  <Label>Unit</Label>
                  <Controller name="unit" control={control} render={({ field }) => (
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <SelectTrigger><SelectValue placeholder="Select unit" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Kg">Kg</SelectItem>
                        <SelectItem value="Quintal">Quintal</SelectItem>
                        <SelectItem value="Ton">Ton</SelectItem>
                      </SelectContent>
                    </Select>
                  )} />
                </div>
              </div>
 
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Available Quantity</Label>
                  <Input type="number" {...register("quantity")} placeholder="500" required />
                </div>
                <div>
                  <Label>Min. Order Quantity</Label>
                  <Input type="number" {...register("min_order_quantity")} placeholder="10" />
                </div>
              </div>
 
              <div>
                <Label>Location</Label>
                <Input {...register("location")} placeholder="Ludhiana, Punjab" required />
              </div>
 
              <div>
                <Label>Description</Label>
                <Textarea 
                  {...register("description")} 
                  rows={4}
                  placeholder="Describe your harvest, moisture levels, quality metrics thresholds setup safely..." 
                />
              </div>
            </div>
 
            <Button type="submit" className="w-full bg-green-700 hover:bg-green-800 h-10 font-bold" disabled={loading}>
              {loading ? "Creating Listing..." : "Publish to Marketplace"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
