# NGO Connect API Examples

This document provides practical examples for consuming the NGO Connect API.

## Authentication

### User Registration
```javascript
const response = await fetch('http://localhost:3000/api/auth/register-user', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    fullName: 'John Doe',
    email: 'john@example.com',
    password: 'SecurePass123',
    confirmPassword: 'SecurePass123',
    interests: ['Education', 'Health']
  })
});

const data = await response.json();
console.log(data); // { message: '...', user: {...} }
```

### NGO Registration
```javascript
const response = await fetch('http://localhost:3000/api/auth/register-ngo', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Hope Foundation',
    email: 'hope@example.com',
    password: 'SecurePass123',
    confirmPassword: 'SecurePass123',
    category: 'Education',
    subcategory: 'Child Education',
    address: '123 Main St, City',
    phone: '+1234567890',
    mission: 'Empowering children through education'
  })
});

const data = await response.json();
console.log(data); // { message: '...', ngo: {...} }
```

### Login
```javascript
const response = await fetch('http://localhost:3000/api/auth/login', {
  method: 'POST',
  credentials: 'include', // Important for cookies
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'user@example.com',
    password: 'SecurePass123',
    userType: 'user' // or 'ngo'
  })
});

const data = await response.json();
console.log(data); // { message: '...', user: {...} }
```

### Logout
```javascript
const response = await fetch('http://localhost:3000/api/auth/logout', {
  method: 'POST',
  credentials: 'include'
});

const data = await response.json();
console.log(data); // { message: 'Logged out successfully' }
```

## NGO Operations

### Search NGOs
```javascript
// Search by name
const response = await fetch(
  'http://localhost:3000/api/ngos?search=Hope&category=Education&page=1&limit=10'
);

const data = await response.json();
console.log(data);
// {
//   data: [...],
//   pagination: { total, page, limit, pages }
// }
```

### Get NGO Details
```javascript
const ngoId = '507f1f77bcf86cd799439011'; // MongoDB ObjectId

const response = await fetch(`http://localhost:3000/api/ngos/${ngoId}`);

const data = await response.json();
console.log(data);
// {
//   ngo: {...},
//   recentPosts: [...],
//   upcomingEvents: [...]
// }
```

### Follow NGO
```javascript
const ngoId = '507f1f77bcf86cd799439011';

const response = await fetch(`http://localhost:3000/api/ngos/${ngoId}/follow`, {
  method: 'POST',
  credentials: 'include'
});

const data = await response.json();
console.log(data);
// {
//   message: 'Followed',
//   following: true,
//   followerCount: 1234
// }
```

## Posts

### Get Posts
```javascript
// Get all posts or filter by NGO
const response = await fetch('http://localhost:3000/api/posts?page=1&limit=10');

const data = await response.json();
console.log(data);
// {
//   data: [{...}, {...}],
//   pagination: {...}
// }

// Get NGO-specific posts
const ngoResponse = await fetch(
  'http://localhost:3000/api/posts?ngoId=507f1f77bcf86cd799439011'
);
```

### Create Post
```javascript
const response = await fetch('http://localhost:3000/api/posts', {
  method: 'POST',
  credentials: 'include',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    content: 'Check out our latest project!',
    images: ['https://example.com/photo.jpg'] // optional
  })
});

const data = await response.json();
console.log(data); // { message: '...', post: {...} }
```

### Like Post
```javascript
const postId = '507f1f77bcf86cd799439011';

const response = await fetch(`http://localhost:3000/api/posts/${postId}/like`, {
  method: 'POST',
  credentials: 'include'
});

const data = await response.json();
console.log(data);
// {
//   message: 'Liked',
//   liked: true,
//   likeCount: 123
// }
```

### Add Comment
```javascript
const postId = '507f1f77bcf86cd799439011';

const response = await fetch(
  `http://localhost:3000/api/posts/${postId}/comments`,
  {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      text: 'This is amazing! Great work!'
    })
  }
);

const data = await response.json();
console.log(data); // { message: '...', post: {...} }
```

## Events

### Get Events
```javascript
// Get all upcoming events
const response = await fetch('http://localhost:3000/api/events?page=1&limit=10');

const data = await response.json();
console.log(data);
// {
//   data: [{...}, {...}],
//   pagination: {...}
// }

// Get featured events
const featuredResponse = await fetch(
  'http://localhost:3000/api/events?featured=true'
);

// Get NGO-specific events
const ngoResponse = await fetch(
  'http://localhost:3000/api/events?ngoId=507f1f77bcf86cd799439011'
);
```

### Create Event (NGO only)
```javascript
const response = await fetch('http://localhost:3000/api/events', {
  method: 'POST',
  credentials: 'include',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    title: 'Community Cleanup Drive',
    description: 'Join us in cleaning up the local park',
    category: 'Environment',
    startDate: '2025-06-15T09:00:00Z',
    endDate: '2025-06-15T12:00:00Z',
    location: 'Central Park, New York',
    volunteersNeeded: 50,
    image: 'https://example.com/event.jpg'
  })
});

const data = await response.json();
console.log(data); // { message: '...', event: {...} }
```

### Apply to Volunteer
```javascript
const eventId = '507f1f77bcf86cd799439011';

const response = await fetch(
  `http://localhost:3000/api/events/${eventId}/volunteer`,
  {
    method: 'POST',
    credentials: 'include'
  }
);

const data = await response.json();
console.log(data); // { message: '...', event: {...} }
```

## Donations

### Get Donations
```javascript
// Get all donations
const response = await fetch('http://localhost:3000/api/donations');

// Get donations to specific NGO
const ngoResponse = await fetch(
  'http://localhost:3000/api/donations?ngoId=507f1f77bcf86cd799439011'
);

// Get user's donations
const userResponse = await fetch(
  'http://localhost:3000/api/donations?userId=507f1f77bcf86cd799439011'
);

const data = await response.json();
console.log(data); // { data: [...] }
```

### Create Donation
```javascript
const response = await fetch('http://localhost:3000/api/donations', {
  method: 'POST',
  credentials: 'include',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    ngoId: '507f1f77bcf86cd799439011',
    amount: 50, // in USD
    frequency: 'one-time', // or 'monthly', 'yearly'
    message: 'Keep up the great work!',
    anonymous: false
  })
});

const data = await response.json();
console.log(data);
// {
//   clientSecret: 'pi_..._secret_...', // For Stripe payment
//   donation: {...}
// }

// Use clientSecret to complete payment with Stripe.js
```

## Error Handling

All endpoints return error responses in this format:

```javascript
// Error response example
{
  "error": "User already registered"
}
```

HTTP Status Codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `401` - Unauthorized (auth required)
- `403` - Forbidden (wrong user type)
- `404` - Not Found
- `500` - Server Error

## JavaScript Fetch Helper

Create a reusable fetch wrapper:

```javascript
async function apiCall(endpoint, options = {}) {
  const url = `http://localhost:3000/api${endpoint}`;
  
  const response = await fetch(url, {
    credentials: 'include', // Always include cookies
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    },
    ...options
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'API Error');
  }

  return data;
}

// Usage
try {
  const ngos = await apiCall('/ngos?search=education');
  console.log(ngos);
} catch (error) {
  console.error('Error:', error.message);
}
```

## Rate Limiting & Pagination

All list endpoints support pagination:

```javascript
// Get page 2 with 20 items per page
const response = await fetch(
  'http://localhost:3000/api/ngos?page=2&limit=20'
);
```

Response includes pagination info:
```json
{
  "data": [...],
  "pagination": {
    "total": 150,
    "page": 2,
    "limit": 20,
    "pages": 8
  }
}
```

## Testing with cURL

```bash
# Register user
curl -X POST http://localhost:3000/api/auth/register-user \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Test User",
    "email": "test@example.com",
    "password": "Test123456",
    "confirmPassword": "Test123456"
  }'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Test123456",
    "userType": "user"
  }' \
  -c cookies.txt

# Get NGOs (with authentication)
curl http://localhost:3000/api/ngos \
  -b cookies.txt
```

## WebSocket Support (Coming Soon)

Real-time notifications will be available at:
- `wss://localhost:3000/api/notifications`

## API Response Examples

### User Object
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "fullName": "John Doe",
  "email": "john@example.com",
  "avatar": "https://...",
  "bio": "Passionate about education",
  "userType": "user",
  "interests": ["Education", "Health"],
  "followers": [],
  "following": [],
  "createdAt": "2025-01-15T10:30:00Z"
}
```

### NGO Object
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "name": "Hope Foundation",
  "category": "Education",
  "address": "123 Main St",
  "mission": "Empowering children through education",
  "followerCount": 1234,
  "verificationStatus": "verified",
  "createdAt": "2025-01-10T08:00:00Z"
}
```

---

For more details, see the main [README.md](./README.md) and [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md).
