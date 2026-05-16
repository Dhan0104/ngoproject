import { NextRequest, NextResponse } from 'next/server';
import connectDB  from '@/lib/mongodb';
import {NGO} from '@/lib/models/ngo.model';
import {Post} from '@/lib/models/post.model';
import {Event} from '@/lib/models/event.model';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB;

    const ngo = await NGO.findById(params.id).select('-password');

    if (!ngo) {
      return NextResponse.json(
        { error: 'NGO not found' },
        { status: 404 }
      );
    }

    // Get NGO's recent posts
    const posts = await Post.find({ author: params.id, authorType: 'NGO' })
      .populate('author')
      .sort({ createdAt: -1 })
      .limit(5);

    // Get NGO's upcoming events
    const events = await Event.find({
      ngo: params.id,
      startDate: { $gte: new Date() },
    })
      .sort({ startDate: 1 })
      .limit(5);

    return NextResponse.json(
      {
        ngo,
        recentPosts: posts,
        upcomingEvents: events,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('NGO detail error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
