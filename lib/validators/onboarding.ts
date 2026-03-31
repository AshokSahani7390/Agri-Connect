import { z } from "zod";

export const farmerOnboardingSchema = z.object({
  fullName: z.string().min(2, "Name required"),
  phone: z.string().min(10, "Invalid Phone"),
  farmName: z.string().min(2, "Farm name is required"),
  state: z.string().min(2, "Location State is required"),
  district: z.string().min(2, "Location District is required"),
  village: z.string().optional(),
  farmingType: z.string().optional(),
  cropsGrown: z.array(z.string()).min(1, "At least one crop required"),
});

export const buyerOnboardingSchema = z.object({
  fullName: z.string().min(2, "Name required"),
  phone: z.string().min(10, "Invalid Phone"),
  businessName: z.string().min(2, "Business name is required"),
  buyerType: z.enum(["trader", "retailer", "corporate", "individual"]),
  state: z.string().min(2, "Location State is required"),
  city: z.string().min(2, "City is required"),
  gstNumber: z.string().optional(),
});
