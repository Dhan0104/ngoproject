import { NextRequest, NextResponse } from 'next/server';
import  connectDB  from '@/lib/mongodb';
import {User} from '@/lib/models/user.model';
import {NGO} from '@/lib/models/ngo.model';
import { generateToken, setAuthCookie } from '@/lib/auth';
import bcryptjs from 'bcryptjs';
import { z } from 'zod';

const loginSchema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Password is required'),
  userType: z.enum(['user', 'ngo']),
});

export async function POST(request: NextRequest) {
  try {
    await connectDB;

    const body = await request.json();
    const validatedData = loginSchema.parse(body);

    let account;
    let model;

    if (validatedData.userType === 'user') {
      model = User;
    } else {
      model = NGO;
    }

    // Find user/NGO
    account = await model.findOne({ email: validatedData.email }).select('+password');

    if (!account) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // Check password
    const isPasswordValid = await bcryptjs.compare(
      validatedData.password,
      account.password
    );

    if (!isPasswordValid) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // Generate token
    const token = await generateToken({
      id: account._id.toString(),
      email: account.email,
      userType: validatedData.userType,
    });

    // Set auth cookie
    await setAuthCookie(token);

    // Return account data (without password)
    const accountData = account.toObject();
    delete accountData.password;

    return NextResponse.json(
      {
        message: 'Login successful',
        user: accountData,
      },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 }
      );
    }
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
