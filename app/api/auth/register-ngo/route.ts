import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import { NGO } from '@/lib/models/ngo.model';
import bcryptjs from 'bcryptjs';
import { generateToken, setAuthCookie } from '@/lib/auth';
import { z } from 'zod';
import { cookies } from "next/headers";

const ngoRegisterSchema = z.object({
  name: z.string().min(2, 'NGO name is required'),
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
  category: z.enum(['Education', 'Health', 'Environment', 'Women', 'Children', 'Disability', 'Other']),
  subcategory: z.string().optional(),
  address: z.string().min(5, 'Address is required'),
  phone: z.string().min(10, 'Phone number is required'),
  mission: z.string().optional(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export async function POST(request: NextRequest) {
  try {
    await connectDB;

    const body = await request.json();
    const validatedData = ngoRegisterSchema.parse(body);

    // Check if NGO already exists
    const existingNGO = await NGO.findOne({ email: validatedData.email });
    if (existingNGO) {
      return NextResponse.json(
        { error: 'Email already registered' },
        { status: 400 }
      );
    }

    // Hash password
    const salt = await bcryptjs.genSalt(10);
    const hashedPassword = await bcryptjs.hash(validatedData.password, salt);

    // Create new NGO
    const ngo = await NGO.create({
      name: validatedData.name,
      email: validatedData.email,
      password: hashedPassword,
      category: validatedData.category,
      subcategory: validatedData.subcategory,
      address: validatedData.address,
      phone: validatedData.phone,
      mission: validatedData.mission,
      registrationDate: new Date(),
    });

    // Generate token
    const token = await generateToken({
      id: ngo._id.toString(),
      email: ngo.email,
      userType: 'ngo',
    });

    // Set auth cookie
    await setAuthCookie(token);

    // Return NGO data (without password)
    const ngoData = ngo.toObject();
    delete ngoData.password;

    return NextResponse.json(
      {
        message: 'NGO registered successfully',
        ngo: ngoData,
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 }
      );
    }
    console.error('NGO registration error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}



