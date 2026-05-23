import { z } from "zod";

export const registerSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, "First name is required")
    .regex(/^[A-Za-z]+$/, "Only alphabets allowed"),

  lastName: z
    .string()
    .trim()
    .min(1, "Last name is required")
    .regex(/^[A-Za-z]+$/, "Only alphabets allowed"),

  mobile: z
    .string()
    .trim()
    .regex(/^[0-9]{10,15}$/, "Mobile number must be 10 digits"),

  email: z.string().trim().email("Enter a valid email address"),
});

export type RegisterFormValues = z.infer<typeof registerSchema>;

export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, "Full name is required")
    .min(3, "Full name must be at least 3 characters")
    .max(50, "Full name must be less than 25 characters")
    .regex(/^[A-Za-z\s]+$/, "Only alphabets allowed"),

  mobile: z
    .string()
    .trim()
    .min(1, "Mobile number is required")
    // This regex triggers if the first digit is NOT 6, 7, 8, or 9
    .regex(/^[6-9][0-9]*$/, "Mobile number must start with 6, 7, 8, or 9")
    .min(10, "Mobile number must be at least 10 digits")
    .max(15, "Mobile number must not exceed 15 digits"),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Enter a valid email address")
    .max(100, "Email must be less than 100 characters"),

  message: z
    .string()
    .trim()
    .min(1, "Enquiry message is required")
    .min(10, "Message must be at least 10 characters")
    .max(500, "Message must not exceed 500 characters"),
});
