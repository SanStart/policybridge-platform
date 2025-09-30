# 🚀 Bridgh Platform - Production Setup Guide

## Prerequisites

1. **Neon Database Account**: Sign up at [neon.tech](https://neon.tech)
2. **Vercel Account**: Sign up at [vercel.com](https://vercel.com)
3. **Domain**: Purchase brigh.com or use a custom domain

## Database Setup (Neon)

### 1. Create Neon Database

1. Go to [Neon Console](https://console.neon.tech)
2. Create a new project named "bridgh-platform"
3. Copy your connection string (it looks like: `postgresql://username:password@host/database`)

### 2. Initialize Database Schema

1. In Neon Console, go to SQL Editor
2. Copy and paste the entire content from `scripts/init-database.sql`
3. Run the script to create all tables and initial data

### 3. Verify Database Setup

Run this query to verify everything is set up:
\`\`\`sql
SELECT 
  (SELECT COUNT(*) FROM users) as users_count,
  (SELECT COUNT(*) FROM thematic_areas) as themes_count,
  (SELECT COUNT(*) FROM evidence_content) as content_count;
\`\`\`

You should see:
- users_count: 4 (admin + 3 test users)
- themes_count: 8 (all thematic areas)
- content_count: 3 (sample evidence content)

## Environment Variables

Create `.env.local` file in your project root:

\`\`\`env
# Database
DATABASE_URL=your_neon_connection_string_here

# JWT Secret (generate a random string)
JWT_SECRET=your_super_secret_jwt_key_here

# API URL
NEXT_PUBLIC_API_URL=http://localhost:3000

# Optional: LLM API Keys for speech generation
OPENAI_API_KEY=your_openai_key_here
ANTHROPIC_API_KEY=your_anthropic_key_here
\`\`\`

## Local Development

1. **Install dependencies:**
\`\`\`bash
npm install
\`\`\`

2. **Run development server:**
\`\`\`bash
npm run dev
\`\`\`

3. **Test the application:**
   - Go to http://localhost:3000
   - Register a new account or use test credentials
   - Test all functionality

## Production Deployment (Vercel)

### 1. Deploy to Vercel

\`\`\`bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
\`\`\`

### 2. Set Environment Variables in Vercel

In Vercel Dashboard:
1. Go to your project settings
2. Add environment variables:
   - `DATABASE_URL`: Your Neon connection string
   - `JWT_SECRET`: Your JWT secret key
   - `NEXT_PUBLIC_API_URL`: Your production domain (e.g., https://brigh.com)

### 3. Custom Domain Setup

1. In Vercel Dashboard, go to Domains
2. Add your custom domain (brigh.com)
3. Configure DNS records as instructed

## Test Credentials

After running the database initialization script, you can use these test accounts:

### Admin Account
- **Email**: admin@bridgh.com
- **Password**: admin123
- **Role**: Admin

### Action Maker
- **Email**: actionmaker@bridgh.com  
- **Password**: hello
- **Role**: Action Maker

### Collaborator
- **Email**: collaborator@bridgh.com
- **Password**: hello
- **Role**: Collaborator

### Reviewer
- **Email**: reviewer@bridgh.com
- **Password**: hello
- **Role**: Reviewer

## Features Available

### ✅ User Registration & Authentication
- Real user registration with Neon database
- JWT-based authentication
- Role-based access control

### ✅ Evidence Content Management
- Collaborators can upload evidence-based content
- Content stored in Neon database
- File upload support (URLs)

### ✅ Review System
- Reviewers can access pending content
- Approve, reject, or request revisions
- Review comments and status tracking

### ✅ Dashboard Analytics
- Real user statistics from database
- Content download tracking
- User activity monitoring

### ✅ AI Speech Generation
- Convert evidence content to speeches
- English and Swahili support
- Multiple speech types and audiences

## Production Checklist

- [ ] Neon database created and initialized
- [ ] Environment variables configured
- [ ] Application deployed to Vercel
- [ ] Custom domain configured
- [ ] SSL certificate active
- [ ] Test all user roles and functionality
- [ ] Monitor database performance
- [ ] Set up backup strategy

## Support

For production support:
- Database issues: Check Neon Console logs
- Deployment issues: Check Vercel deployment logs
- Application errors: Check browser console and network tab

## Security Notes

1. **JWT Secret**: Use a strong, random secret key
2. **Database**: Neon provides built-in security and SSL
3. **HTTPS**: Vercel provides automatic HTTPS
4. **Environment Variables**: Never commit secrets to git

Your Bridgh platform is now production-ready with full database functionality!
