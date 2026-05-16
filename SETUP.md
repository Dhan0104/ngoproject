# NGO Connect - Setup & Installation Guide

## Overview
NGO Connect is a full-stack Next.js application for connecting NGOs with volunteers and donors. It includes user authentication, NGO profiles, newsfeed, events management, volunteer opportunities, and donation system.

## Tech Stack
- **Frontend**: Next.js 15, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Node.js
- **Database**: MongoDB with Mongoose ORM
- **Authentication**: JWT with httpOnly cookies
- **Payments**: Stripe integration
- **File Storage**: Ready for Vercel Blob or Cloudinary integration

## Prerequisites
- Node.js 18+ 
- MongoDB Atlas account (or local MongoDB)
- Stripe account for payments
- npm (v9+) or yarn

## Installation Steps

### 1. Clone & Setup
```bash
# Install dependencies
npm install

# Copy environment template
cp .env.local.example .env.local
```

### 2. Environment Configuration
Update `.env.local` with your actual values:

```env
# MongoDB Connection
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ngo-connect?retryWrites=true&w=majority

# JWT Secret (Generate a strong random string)
JWT_SECRET=your-super-secret-jwt-key-change-this

# Stripe Keys (Get from Stripe Dashboard)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Run Development Server
```bash
npm run dev
```

Visit `http://localhost:3000` in your browser.

## Database Schema Overview

### Models Created
1. **User** - Individual users/volunteers
   - fullName, email, password, avatar, bio
   - interests, followers, following

2. **NGO** - Non-profit organizations
   - name, email, category, address, phone
   - logo, coverImage, mission, description
   - followers, documents, photos

3. **Post** - Social media posts from NGOs
   - content, images, likes, comments
   - author (User or NGO)

4. **Event** - Volunteer opportunities
   - title, description, startDate, endDate
   - location, volunteersNeeded, volunteers list

5. **Donation** - Financial contributions
   - donor, ngo, amount, paymentMethod
   - frequency (one-time, monthly, yearly)

6. **Notification** - System notifications
   - recipient, type, message, read status

## API Endpoints

### Authentication
- `POST /api/auth/register-user` - Register as user
- `POST /api/auth/register-ngo` - Register as NGO
- `POST /api/auth/login` - Login user/NGO
- `POST /api/auth/logout` - Logout

### NGOs
- `GET /api/ngos` - List all NGOs (with search & filters)
- `GET /api/ngos/[id]` - Get NGO details
- `POST /api/ngos/[id]/follow` - Follow/unfollow NGO

### Posts
- `GET /api/posts` - List posts
- `POST /api/posts` - Create post (auth required)
- `POST /api/posts/[id]/like` - Like/unlike post
- `POST /api/posts/[id]/comments` - Add comment

### Events
- `GET /api/events` - List events
- `POST /api/events` - Create event (NGO auth required)
- `POST /api/events/[id]/volunteer` - Apply to volunteer

### Donations
- `GET /api/donations` - List donations
- `POST /api/donations` - Create donation (Stripe)

## Pages Overview

### Public Pages
- `/` - Landing page with features overview
- `/login` - Login for users and NGOs
- `/register-user` - User registration
- `/register-ngo` - NGO registration (3-step form)
- `/explore` - Browse and search NGOs
- `/events` - View all upcoming events
- `/ngos/[id]` - Individual NGO profile

### Protected Pages
- `/dashboard` - User dashboard
- `/ngo-dashboard` - NGO dashboard
- `/profile` - User profile edit
- `/ngo-profile` - NGO profile edit
- `/my-donations` - User's donation history
- `/my-volunteer` - User's volunteer activities
- `/ngo-events` - Manage NGO events
- `/ngo-donations` - View NGO donations

## Key Features Implemented

### Phase 1-2: Authentication & Setup ✅
- User registration (email, password, interests)
- NGO registration (3-step form with details validation)
- Login system with JWT + httpOnly cookies
- Password hashing with bcryptjs
- Input validation with Zod

### Phase 3: NGO Search & Profiles ✅
- Search NGOs by name or mission
- Filter by category
- View NGO details with follow functionality
- See recent posts and upcoming events

### Phase 4: Newsfeed & Interactions ✅
- Create posts (for NGOs)
- Like/unlike posts
- Comment on posts
- View newsfeed

### Phase 5: Events & Volunteering ✅
- Create events (NGO only)
- Browse upcoming events
- Apply to volunteer
- Track volunteer status

### Phase 6: Donations ✅
- Stripe integration for payments
- One-time and recurring donations
- Donation tracking
- Anonymous donation option

### Phase 7: Dashboard & Notifications
- User dashboard with quick access
- NGO dashboard with stats
- Activity feed
- Profile management (ready to implement)

## Testing the Application

### Test User Flow
1. Visit homepage → Click "Register as Person"
2. Create account with name, email, password
3. Choose interests and register
4. View dashboard → Explore NGOs
5. Click on NGO to view profile and follow
6. Browse events and volunteer
7. Make a donation (Stripe)

### Test NGO Flow
1. Visit homepage → Click "Register as NGO"
2. Fill 3-step form (Basic Details → Legal Details → Contact Person)
3. Create account
4. Access NGO dashboard
5. Create posts
6. Create events
7. View donations received

## Common Issues & Solutions

### MongoDB Connection Error
- Ensure MONGODB_URI is correct
- Check IP whitelist in MongoDB Atlas
- Verify network connectivity

### Stripe Payment Failing
- Ensure NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY is public
- Check STRIPE_SECRET_KEY is secret
- Use Stripe test keys for development

### Authentication Issues
- Clear browser cookies
- Ensure JWT_SECRET is consistent
- Check token expiration settings

## Future Enhancements

1. **File Uploads**
   - Integrate Vercel Blob or Cloudinary
   - NGO logo and photo uploads
   - Document verification

2. **Advanced Features**
   - Real-time notifications (WebSockets)
   - Messaging between users and NGOs
   - NGO verification system
   - Impact metrics dashboard
   - Photo gallery
   - Impact stories

3. **Admin Panel**
   - User management
   - NGO verification
   - Content moderation
   - Analytics dashboard

4. **Mobile App**
   - React Native version
   - Push notifications
   - Offline support

## Deployment

### Vercel (Recommended)
```bash
vercel
```

### Other Platforms
- Ensure Node.js 18+ is installed
- Set environment variables in platform dashboard
- Run `pnpm build && pnpm start`

## Support & Contributing
For issues or suggestions, please reach out or submit a pull request.

## License
MIT License - Free to use and modify
