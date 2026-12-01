import { z } from "zod";

export const travellerSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, "Full name is required")
    .refine(
      (value) => value.split(/\s+/).filter(Boolean).length >= 2,
      "Please enter your first and last name"
    ),

  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),

  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),

  passportNumber: z
    .string()
    .trim()
    .min(1, "Passport number is required")
    .regex(
      /^[A-Za-z0-9]{6,12}$/,
      "Enter a valid passport number"
    ),
});

export const travellersFormSchema = z.object({
  travellers: z
    .array(travellerSchema)
    .min(1, "At least one traveller is required")
    .max(6, "Maximum 6 travellers are allowed"),
});

export type Traveller = z.infer<typeof travellerSchema>;

export type TravellersFormData = z.infer<
  typeof travellersFormSchema
>;
