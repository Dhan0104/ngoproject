import { NextRequest, NextResponse } from 'next/server';
import connectDB  from '@/lib/mongodb';
import {Donation} from '@/lib/models/donation.model';
import { getCurrentUser } from '@/lib/auth';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
 apiVersion: '2026-04-22.dahlia'
});

export async function GET(request: NextRequest) {
  try {
    await connectDB;

    const ngoId = request.nextUrl.searchParams.get('ngoId');
    const userId = request.nextUrl.searchParams.get('userId');

    const query: any = { status: 'completed' };

    if (ngoId) {
      query.ngo = ngoId;
    }

    if (userId) {
      query.donor = userId;
    }

    const donations = await Donation.find(query)
      .populate('donor', 'fullName email')
      .populate('ngo', 'name logo')
      .sort({ createdAt: -1 });

    return NextResponse.json(
      {
        data: donations,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Donations fetch error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB;

    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { ngoId, amount, frequency, message } = await request.json();

    if (!ngoId || !amount) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Create Stripe payment intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100),
      currency: 'usd',
      metadata: {
        ngoId,
        userId: user.id,
        frequency,
      },
    });

    // Create donation record with pending status
    const donation = await Donation.create({
      donor: user.id,
      ngo: ngoId,
      amount,
      currency: 'USD',
      paymentMethod: 'stripe',
      transactionId: paymentIntent.id,
      status: 'pending',
      frequency,
      message,
      isRecurring: frequency !== 'one-time',
    });

    return NextResponse.json(
      {
        clientSecret: paymentIntent.client_secret,
        donation,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Donation creation error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
