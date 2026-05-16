import { NextRequest, NextResponse } from 'next/server';
import  connectDB  from '@/lib/mongodb';
import {NGO} from '@/lib/models/ngo.model';
import { getCurrentUser } from '@/lib/auth';

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB;

    // Get current user
    const user = await getCurrentUser();
    if (!user || user.userType !== 'user') {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const ngo = await NGO.findById(params.id);

    if (!ngo) {
      return NextResponse.json(
        { error: 'NGO not found' },
        { status: 404 }
      );
    }

    // Check if already following
    const isFollowing = ngo.followers.includes(user.id);

    if (isFollowing) {
      // Unfollow
     ngo.followers = ngo.followers.filter(
  (f: string | { toString(): string }) =>
    f.toString() !== user.id
);} else {
      // Follow
      ngo.followers.push(user.id);
      ngo.followerCount += 1;
    }

    await ngo.save();

    return NextResponse.json(
      {
        message: isFollowing ? 'Unfollowed' : 'Followed',
        following: !isFollowing,
        followerCount: ngo.followerCount,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Follow error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
