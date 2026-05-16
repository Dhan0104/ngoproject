# NGO Connect - Social Platform for NGOs & Supporters

A modern, fully-functional web platform connecting Non-Governmental Organizations with volunteers, donors, and supporters. Built with Next.js 15, MongoDB, and Stripe.

![NGO Connect Banner](https://img.shields.io/badge/Next.js-15-black?style=flat-square) ![MongoDB](https://img.shields.io/badge/MongoDB-Ready-green?style=flat-square) ![Stripe](https://img.shields.io/badge/Stripe-Integrated-blue?style=flat-square) ![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue?style=flat-square)

## Features

### For Users
- 🎯 **Discover NGOs** - Search and filter organizations by category, mission, and location
- 🤝 **Follow NGOs** - Stay updated with latest activities and posts
- 🎪 **Volunteer** - Browse and apply for volunteer opportunities and events
- 💝 **Donate** - Support causes with secure one-time or recurring donations
- 📱 **Social Engagement** - Like, comment, and share posts from NGOs

### For NGOs
- 📝 **Create Posts** - Share updates, photos, and stories with followers
- 🎯 **Manage Events** - Organize volunteer events and track applications
- 💰 **Accept Donations** - Receive funds directly through Stripe integration
- 👥 **Build Community** - Grow follower base and engage supporters
- 📊 **Dashboard** - Monitor followers, events, donations, and volunteers

### Platform Features
- ✅ Secure user authentication with JWT
- ✅ Responsive design for all devices
- ✅ Real-time follower updates
- ✅ Comprehensive search and filtering
- ✅ Professional UI with smooth animations
- ✅ Input validation and error handling

## Quick Start

### Prerequisites
- Node.js 18+ and npm (v9+)
- MongoDB Atlas account (or local MongoDB)
- Stripe account (for payments)

### Installation

```bash
# Clone repository
git clone <repo-url>
cd ngo-connect

# Install dependencies
npm install

# Setup environment variables
cp .env.local.example .env.local

# Edit .env.local with your details:
# - MONGODB_URI: Your MongoDB connection string
# - JWT_SECRET: A random string for JWT signing
# - NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: Stripe public key
# - STRIPE_SECRET_KEY: Stripe secret key

# Start development server
npm run dev

# Open http://localhost:3000 in your browser
```

## First Steps

### 1. Register Your Account
- **As User**: Click "Register as Person" on homepage
- **As NGO**: Click "Register as NGO" and complete the 3-step form

### 2. Explore & Connect
- **Users**: Navigate to "Explore" to find and follow NGOs
- **NGOs**: Go to dashboard and create your first post

### 3. Take Action
- **Users**: Apply to volunteer events or make a donation
- **NGOs**: Create events or publish posts

## Project Structure

```
ngo-connect/
├── app/
│   ├── api/              # Backend API routes
│   ├── dashboard/        # User dashboard
│   ├── ngo-dashboard/    # NGO dashboard
│   ├── explore/          # Browse NGOs
│   ├── events/           # Volunteer events
│   ├── login/            # Login page
│   ├── register-user/    # User registration
│   ├── register-ngo/     # NGO registration
│   └── ngos/[id]/        # NGO profile pages
├── lib/
│   ├── models/           # MongoDB Mongoose schemas
│   ├── auth.ts           # Authentication logic
│   └── mongodb.ts        # Database connection
└── public/               # Static assets
```

## Technology Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 15, React 19, TypeScript, Tailwind CSS |
| **Backend** | Next.js API Routes |
| **Database** | MongoDB with Mongoose |
| **Auth** | JWT + httpOnly Cookies |
| **Payments** | Stripe Integration |
| **Validation** | Zod Schema Validation |

## API Documentation

### Authentication Endpoints
```
POST   /api/auth/register-user       # Register user
POST   /api/auth/register-ngo        # Register NGO
POST   /api/auth/login               # Login user/NGO
POST   /api/auth/logout              # Logout
```

### NGO Endpoints
```
GET    /api/ngos                     # List NGOs
GET    /api/ngos/[id]                # Get NGO details
POST   /api/ngos/[id]/follow         # Follow/unfollow
```

### Content Endpoints
```
GET    /api/posts                    # List posts
POST   /api/posts                    # Create post
POST   /api/posts/[id]/like          # Like post
POST   /api/posts/[id]/comments      # Comment on post

GET    /api/events                   # List events
POST   /api/events                   # Create event
POST   /api/events/[id]/volunteer    # Apply to volunteer
```

### Donation Endpoints
```
GET    /api/donations                # List donations
POST   /api/donations                # Create donation
```

## Database Models

### User
Stores individual user accounts with interests and social connections.

### NGO
Stores organization profiles with verification status and media.

### Post
Social media posts from NGOs with engagement metrics.

### Event
Volunteer opportunities with status tracking.

### Donation
Financial transactions with Stripe integration.

### Notification
Activity feed notifications for users.

## Environment Variables

```env
# MongoDB
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/ngo-connect

# JWT
JWT_SECRET=your-secret-key-here

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...

# Application
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Development

### Run Development Server
```bash
pnpm dev
```

### Build for Production
```bash
pnpm build
pnpm start
```

### Type Checking
```bash
pnpm type-check
```

### Lint Code
```bash
pnpm lint
```

## Project Phases

### ✅ Phase 1-2: Setup & Authentication
- Database models and MongoDB connection
- User and NGO registration with validation
- Login system with JWT + httpOnly cookies
- Password hashing with bcryptjs

### ✅ Phase 3: NGO Profiles & Search
- Search NGOs by name, mission, category
- Individual NGO profile pages
- Follow/unfollow functionality
- Display follower counts

### ✅ Phase 4: Newsfeed & Social
- Create posts (NGO-specific)
- Like and comment on posts
- View post engagement metrics
- Newsfeed sorting and pagination

### ✅ Phase 5: Events & Volunteering
- Create volunteer events
- Browse upcoming events with filters
- Apply to volunteer
- Track volunteer status

### ✅ Phase 6: Donations
- Stripe payment integration
- One-time and recurring donations
- Donation tracking and receipts
- NGO donation dashboard

### ✅ Phase 7: Dashboards & Notifications
- User and NGO dashboards
- Activity dashboards
- Notification system ready
- Profile management

## Testing

### Test User Registration
```
Email: testuser@example.com
Password: TestPassword123
```

### Test NGO Registration
```
Email: testngo@example.com
Password: TestPassword123
```

### Test Stripe Payments
- Card: 4242 4242 4242 4242
- Expiry: 12/25
- CVC: 123

## Deployment

### Deploy to Vercel (Recommended)
```bash
vercel
```

### Deploy to Other Platforms
1. Set environment variables in platform dashboard
2. Run `pnpm build`
3. Deploy the `.next` folder

## Features Coming Soon

- 📸 Image upload with Vercel Blob
- 📧 Email notifications
- 🔔 Real-time notifications with WebSockets
- 💬 Direct messaging
- 📊 Impact metrics and analytics
- 👨‍💼 Admin verification panel
- 🌍 Multi-language support

## Performance & Security

- **Security**: JWT authentication, password hashing, input validation
- **Performance**: Database indexing, pagination, optimized queries
- **Reliability**: Error handling, validation, logging
- **Scalability**: Modular architecture, ready for caching

## Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## Support

For issues, questions, or suggestions:
- Open a GitHub issue
- Check the [SETUP.md](./SETUP.md) guide
- Review [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) for detailed documentation

## License

MIT License - Feel free to use this project for your own purposes.

## Acknowledgments

- Built with Next.js, React, and TypeScript
- Database powered by MongoDB
- Payments processed through Stripe
- Styled with Tailwind CSS

---

**Ready to connect? Start using NGO Connect today!**

Visit `http://localhost:3000` after setup to begin exploring.
