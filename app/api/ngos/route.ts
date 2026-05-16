import { NextRequest, NextResponse } from 'next/server';
import  connectDB  from '@/lib/mongodb';
import {NGO} from '@/lib/models/ngo.model';

export async function GET(request: NextRequest) {
  try {
    await connectDB;

    const searchParams = request.nextUrl.searchParams;
    const search = searchParams.get('search') || '';
    const category = searchParams.get('category') || '';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');

    // Build query
    const query: any = { verificationStatus: 'verified' };

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { mission: { $regex: search, $options: 'i' } },
      ];
    }

    if (category && category !== 'All Categories') {
      query.category = category;
    }

    // Calculate pagination
    const skip = (page - 1) * limit;

    // Get total count
    const total = await NGO.countDocuments(query);

    // Get NGOs
    const ngos = await NGO.find(query)
      .select('-password')
      .skip(skip)
      .limit(limit)
      .sort({ followerCount: -1 });

    return NextResponse.json(
      {
        data: ngos,
        pagination: {
          total,
          page,
          limit,
          pages: Math.ceil(total / limit),
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('NGO search error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
