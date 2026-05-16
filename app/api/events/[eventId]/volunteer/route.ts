import { NextRequest, NextResponse } from 'next/server';
import  connectDB  from '@/lib/mongodb';
import {Event} from '@/lib/models/event.model';
import { getCurrentUser } from '@/lib/auth';

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB;

    const user = await getCurrentUser();
    if (!user || user.userType !== 'user') {
      return NextResponse.json(
        { error: 'Only users can volunteer' },
        { status: 401 }
      );
    }

    const event = await Event.findById(params.id);

    if (!event) {
      return NextResponse.json(
        { error: 'Event not found' },
        { status: 404 }
      );
    }

    // Check if already applied
 const alreadyApplied = event.volunteers.some(
  (v: any) => v.user.toString() === user.id
);
    if (alreadyApplied) {
      return NextResponse.json(
        { error: 'You have already applied to this event' },
        { status: 400 }
      );
    }

    // Add volunteer
    event.volunteers.push({
      user: user.id,
      status: 'applied',
      appliedAt: new Date(),
    });

    event.volunteers_count += 1;

    await event.save();
    await event.populate('volunteers.user');

    return NextResponse.json(
      {
        message: 'Applied to volunteer successfully',
        event,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Volunteer apply error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
