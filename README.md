# Ajira Job Platform

A modern, elegant job board platform that connects job seekers with employers. Built with React, TypeScript, Express, and tRPC for a seamless full-stack experience.

## Features

### For Job Seekers
- **Browse Jobs** - Search and filter job listings by title, location, and job type
- **View Job Details** - See complete job descriptions and requirements
- **Apply to Jobs** - Submit applications with optional cover letters
- **Manage Profile** - Create and update your professional profile
- **Track Applications** - Monitor the status of your job applications
- **Resume Upload** - Upload and manage your resume

### For Employers
- **Post Jobs** - Create and publish job listings quickly
- **Manage Jobs** - Edit, update, or close job postings
- **Review Applications** - View candidate profiles and applications
- **Track Candidates** - Monitor application status and add notes
- **Candidate Management** - Filter and organize applications by status

## Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS 4
- **Backend**: Express.js, Node.js
- **Database**: MySQL/TiDB with Drizzle ORM
- **API**: tRPC for end-to-end type safety
- **Authentication**: Clerk
- **File Storage**: S3 for resume uploads
- **UI Components**: shadcn/ui

## 🚀 How to Run This Project

### Prerequisites

Before starting, make sure you have:
- **Node.js 18+** - [Download here](https://nodejs.org/)
- **pnpm** (package manager) - Install with: `npm install -g pnpm`
- **A code editor** - VS Code, Cursor, or any editor
- **A MySQL/TiDB database** - See setup options below

### Step 1: Get the Project Files

#### Option A: Download from Manus Platform
1. Open the Manus Management UI
2. Click the menu (⋯) in the top-right corner
3. Select "Download as ZIP"
4. Extract the ZIP file to your desired location
5. Open the folder in your code editor

#### Option B: Clone from GitHub
```bash
git clone <repository-url>
cd ajira-platform
```

### Step 2: Install Dependencies

Open a terminal in the project folder and run:

```bash
pnpm install
```

This downloads all required packages (React, Express, Tailwind, etc.). This may take 2-3 minutes.

**If you don't have pnpm installed:**
```bash
npm install -g pnpm
pnpm install
```

### Step 3: Set Up Your Database

You need a MySQL database. Choose one:

#### Option 1: Free Cloud Database (Recommended)
- **PlanetScale** (easiest): https://planetscale.com
  1. Sign up for free
  2. Create a new database
  3. Copy the connection string (looks like: `mysql://user:pass@host/dbname`)

- **Railway**: https://railway.app
  - Free tier includes MySQL database
  
- **Render**: https://render.com
  - Offers free PostgreSQL (requires schema changes)

#### Option 2: Local MySQL
- Install MySQL locally
- Create a database: `CREATE DATABASE ajira_platform;`
- Connection string: `mysql://root:password@localhost:3306/ajira_platform`

### Step 4: Create Environment Variables File

Create a file named `.env.local` in the root folder (same level as `package.json`):

```env
# Database connection (REQUIRED - replace with your database URL)
DATABASE_URL=mysql://user:password@host:port/database

# Clerk (https://dashboard.clerk.com — create an application, then copy keys)
CLERK_SECRET_KEY=sk_test_...
# Publishable key: use one of these (same value from Clerk dashboard)
VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
# NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...

# Optional: comma-separated Clerk user ids (`user_...`) that receive the admin role
# CLERK_ADMIN_USER_IDS=user_abc123,user_def456

# Optional: legacy Manus Forge notifications (omit unless you still use that service)
# BUILT_IN_FORGE_API_URL=https://api.manus.im
# BUILT_IN_FORGE_API_KEY=your_api_key
```

**Important**: Set `DATABASE_URL`, `CLERK_SECRET_KEY`, and a publishable key (`VITE_CLERK_PUBLISHABLE_KEY`, `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, or `CLERK_PUBLISHABLE_KEY` — they are equivalent here). In the Clerk dashboard, add your dev URL (e.g. `http://localhost:3000`) under **Allowed origins** / redirect URLs.

**Debugging sign-in**: Add `VITE_AUTH_DEBUG=true` (browser console, `[Auth]` logs) and `CLERK_AUTH_DEBUG=1` (server terminal; Clerk user id + DB path). Restart the dev server after changing env.

### Step 5: Initialize the Database

Run this command to create all database tables:

```bash
pnpm db:push
```

You should see output like:
```
✓ Database tables created successfully
```

### Step 6: Start the Development Server

Run this command to start the application:

```bash
pnpm dev
```

You should see output like:
```
✓ Server running on http://localhost:3000
✓ Vite dev server ready
```

### Step 7: Open in Browser

Open your web browser and go to:
```
http://localhost:3000
```

You should see the Ajira homepage! 🎉

## Using the Application

### First Time Setup

1. Click **"Sign In"** button
2. Sign in with Clerk (email, Google, etc., depending on your Clerk settings)
3. Choose your role: **"I'm Looking for a Job"** or **"I'm Hiring"**
4. Start exploring!

### For Job Seekers

1. **Browse Jobs** - Go to "Jobs" page to see all available positions
2. **Search & Filter** - Use the search bar and filters to find jobs
3. **View Details** - Click "View Details" to see full job information
4. **Apply** - Click "Apply Now" to submit your application
5. **Upload Resume** - Go to "My Profile" to upload your resume
6. **Track Status** - Visit "My Applications" to see application status

### For Employers

1. **Post a Job** - Click "Post Job" to create a new listing
2. **Fill Details** - Enter job title, location, description, and salary
3. **Publish** - Click "Post Job" to make it live
4. **Review Applications** - Go to "Applications" to see candidates
5. **Manage** - Update application status or add notes

## Available Commands

```bash
# Start development server (with hot reload)
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Push database changes
pnpm db:push

# Generate database migrations
pnpm db:generate

# Run tests
pnpm test

# Check TypeScript errors
pnpm check

# Format code
pnpm format
```

## Project Structure

```
ajira-platform/
├── client/                 # React frontend
│   ├── src/
│   │   ├── pages/         # Page components (Home, Jobs, Profile, etc.)
│   │   ├── components/    # Reusable UI components
│   │   ├── lib/           # Utilities and helpers
│   │   └── App.tsx        # Main app with routing
│   └── index.html
├── server/                # Express backend
│   ├── routers.ts         # tRPC API procedures
│   ├── db.ts              # Database queries
│   └── _core/             # Core server logic (auth, Clerk, etc.)
├── drizzle/               # Database schema and migrations
│   └── schema.ts
├── shared/                # Shared types and constants
└── package.json
```

## Database Schema

### Users
- `id` - Unique identifier
- `clerkId` - Clerk user id (`user_...`)
- `name` - User's name
- `email` - User's email
- `role` - `user` (job seeker) or `employer`

### Jobs
- `id` - Unique identifier
- `employerId` - Who posted the job
- `title` - Job title
- `location` - Job location
- `jobType` - `full-time`, `part-time`, `contract`, or `internship`
- `salaryMin`, `salaryMax` - Salary range
- `description` - Full job description

### Applications
- `id` - Unique identifier
- `jobId` - Which job
- `userId` - Who applied
- `status` - `applied`, `reviewed`, `accepted`, or `rejected`
- `coverLetter` - Optional message from applicant

### Job Seeker Profiles
- `id` - Unique identifier
- `userId` - Associated user
- `resumeUrl` - Link to uploaded resume
- `bio` - User bio/summary

## Troubleshooting

### "Cannot find module 'pnpm'"
```bash
npm install -g pnpm
```

### "DATABASE_URL is not set"
- Check that `.env.local` file exists in the root folder
- Make sure `DATABASE_URL` line is not commented out
- Verify the connection string is correct

### "Port 3000 is already in use"
```bash
pnpm dev -- --port 3001
```

### "Database connection failed"
- Test your database connection string
- Verify your database is running
- Check firewall/IP whitelist if using cloud database
- Make sure you have internet connection

### "404 error on /profile or /applications"
- Make sure you're logged in
- Try refreshing the page
- Clear browser cache

### "Stuck on loading page"
- Check browser console for errors (F12)
- Restart the dev server: Stop with Ctrl+C, then run `pnpm dev` again
- Check that all environment variables are set correctly

### "Unknown column 'clerkId'" (sign-in / `auth.me` fails)
The app expects a `clerkId` column on `users` (Clerk migration). Apply pending SQL migrations against the same database as `DATABASE_URL`:

```bash
pnpm exec drizzle-kit migrate
```

If you use a hosted DB (e.g. Railway), run this from your machine with `.env.local` loaded, or run the SQL in `drizzle/` manually in the provider’s SQL console.

## Deployment

### Deploy to Manus Platform
1. Click **"Publish"** in the Manus Management UI
2. Project deploys automatically
3. Configure custom domain in Settings

### Deploy to Other Platforms
For Railway, Render, Vercel, etc.:
1. Build: `pnpm build`
2. Set environment variables on hosting platform
3. Deploy the `dist` folder
4. Ensure database is accessible from hosting

## Making Changes

### Adding a New Feature

1. **Update database schema** (if needed):
   - Edit `drizzle/schema.ts`
   - Run `pnpm db:push`

2. **Add backend logic**:
   - Create queries in `server/db.ts`
   - Add API procedures in `server/routers.ts`

3. **Build frontend**:
   - Create components in `client/src/components/`
   - Create pages in `client/src/pages/`
   - Call API from React using tRPC

4. **Test**:
   - Write tests in `server/*.test.ts`
   - Run `pnpm test`

## Future Enhancements

- [ ] Email notifications for new applications
- [ ] Advanced job search with saved searches
- [ ] Messaging between employers and candidates
- [ ] Job recommendations based on profile
- [ ] Analytics dashboard for employers
- [ ] Mobile app
- [ ] Video interview integration

## Support & Help

**Having issues?**
1. Check the Troubleshooting section above
2. Review error messages in the browser console (F12)
3. Check server logs in your terminal
4. Verify all environment variables are set

**Need more help?**
- Check the project documentation
- Review the code comments
- Contact support through Manus platform

---

**Built with ❤️ using Manus**

Happy job matching! 🚀
