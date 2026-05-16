import { z } from "zod"

export const signInSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
})

export const userSignUpSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Please enter a valid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  })

export const ngoBasicDetailsSchema = z
  .object({
    ngoName: z.string().min(2, "NGO name must be at least 2 characters"),
    registrationDate: z.string().min(1, "Registration date is required"),
    category: z.string().min(1, "Category is required"),
    subcategory: z.string().optional(),
    address: z.string().min(5, "Address is required"),
    phone: z.string().max(10, "Maximum 10 digits allowed").min(10, "Minimum 10 digits required"),
    email: z.string().email("Please enter a valid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string(),
    mission: z.string().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  })

export const ngoLegalDetailsSchema = z.object({
  registrationNumber: z.string().min(1, "Registration number is required"),
  legalStatus: z.string().min(1, "Legal status is required"),
  documents: z.array(z.string()).optional(),
})

export const ngoContactPersonSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  position: z.string().min(2, "Position/Role is required"),
  phone: z.string().max(10, "Maximum 10 digits allowed").min(10, "Minimum 10 digits required"),
  email: z.string().email("Please enter a valid email address"),
  address: z.string().min(5, "Address is required"),
  declaration: z.boolean().refine((val) => val === true, {
    message: "You must accept the declaration",
  }),
})

export const postSchema = z.object({
  content: z.string().min(1, "Content is required").max(5000),
  images: z.array(z.string()).max(5, "Maximum 5 images allowed").optional(),
})

export const commentSchema = z.object({
  content: z.string().min(1, "Comment cannot be empty").max(500),
})

export const eventSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  date: z.string().min(1, "Date is required"),
  location: z.string().min(3, "Location is required"),
  category: z.string().min(1, "Category is required"),
})

export const donationSchema = z.object({
  amount: z.number().min(1, "Amount must be at least 1"),
  ngoId: z.string().min(1, "NGO is required"),
  message: z.string().optional(),
})
