import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import {User} from '@/lib/models/user.model';
import { generateToken, setAuthCookie } from '@/lib/auth';
import { z } from 'zod';

const registerSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
  interests: z.array(z.string()).optional(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export async function POST(request: NextRequest) {
  try {
    await connectDB;

    const body = await request.json();
    const validatedData = registerSchema.parse(body);

    // Check if user already exists
    const existingUser = await User.findOne({ email: validatedData.email });
    if (existingUser) {
      return NextResponse.json(
        { error: 'Email already registered' },
        { status: 400 }
      );
    }

    // Create new user
    const user = await User.create({
      fullName: validatedData.fullName,
      email: validatedData.email,
      password: validatedData.password,
      userType: 'user',
      interests: validatedData.interests || [],
    });

// Generate token
const token = await generateToken({
  id: user._id.toString(),
  email: user.email,
  userType: user.userType,
});

// Set auth cookie
await setAuthCookie(token);

    // Return user data (without password)
    const { password, ...userWithoutPassword } = user.toObject();

    return NextResponse.json(
      {
        message: 'User registered successfully',
        user: userWithoutPassword,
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
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
