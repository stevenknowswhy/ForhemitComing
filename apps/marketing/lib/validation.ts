import { z } from "zod";

export const emailSchema = z
  .string()
  .min(1, "Email is required")
  .email("Please enter a valid email address")
  .max(255, "Email must be less than 255 characters");

// Accept the formats people actually type: (510) 405-4330, 510-405-4330,
// +1 510 405 4330, or 10 bare digits. Validation normalizes by stripping
// non-digits and an optional leading US country code (1); the submitted
// value itself is left as typed.
const normalizePhoneDigits = (value: string): string => {
  const digits = value.replace(/\D/g, "");
  return digits.length === 11 && digits.startsWith("1") ? digits.slice(1) : digits;
};

export const phoneNumberSchema = z
  .string()
  .refine((value) => normalizePhoneDigits(value).length === 10, {
    message: "Phone number must be 10 digits",
  });

export const phoneSchema = phoneNumberSchema.optional().or(z.literal(""));

export const contactFormSchema = z.object({
  contactType: z.enum([
    "business-owner",
    "partner", 
    "existing-business",
    "website-visitor",
    "marketing"
  ]),
  firstName: z.string().min(1, "First name is required").max(100),
  lastName: z.string().min(1, "Last name is required").max(100),
  email: emailSchema,
  phone: phoneSchema,
  company: z.string().max(200).optional(),
  interest: z.enum([
    "esop-transition",
    "accounting",
    "legal",
    "lending",
    "broker",
    "wealth",
    "appraisal",
    "career",
    "general"
  ]).optional(),
  message: z.string().min(1, "Message is required").max(5000),
});

export const earlyAccessSchema = z.object({
  email: emailSchema,
});

export const jobApplicationSchema = z.object({
  firstName: z.string().min(1).max(100),
  lastName: z.string().min(1).max(100),
  email: emailSchema,
  phone: phoneNumberSchema,
  position: z.string().min(1),
  otherPosition: z.string().optional(),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
export type EarlyAccessData = z.infer<typeof earlyAccessSchema>;
export type JobApplicationData = z.infer<typeof jobApplicationSchema>;
