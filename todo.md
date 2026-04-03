# Ajira Job Platform - TODO

## Design Principle: Clear & Easy to Understand
- Intuitive navigation and user flows
- Clear CTAs and guidance at every step
- Minimal jargon, straightforward language
- Visual hierarchy that guides users naturally

## Database & Schema
- [ ] Create jobs table with title, description, location, job type, salary range
- [ ] Create job_seeker_profiles table with resume URL, work experience
- [ ] Create applications table to track job applications
- [ ] Create application_reviews table for employer feedback
- [ ] Add role field to users table (employer vs job seeker)
- [ ] Run database migrations

## Design & Navigation
- [ ] Define elegant color palette and typography system
- [ ] Create responsive navigation with role-based routing
- [ ] Implement landing page with clear CTA for employers and job seekers
- [ ] Set up DashboardLayout for employer dashboard
- [ ] Set up job seeker dashboard layout

## Job Listing Features
- [ ] Create job listing page with grid/list view
- [ ] Implement search functionality by job title
- [ ] Implement filters: location, job type, salary range
- [ ] Build job detail modal/page with full description
- [ ] Add "Apply Now" button for authenticated job seekers
- [ ] Display job posting date and company info

## Job Seeker Profile
- [ ] Create profile setup page
- [ ] Implement resume upload to S3
- [ ] Build work experience form (company, role, duration, description)
- [ ] Create profile view and edit pages
- [ ] Display profile completion percentage

## Job Applications
- [ ] Build application submission form
- [ ] Store application data with timestamp
- [ ] Create application tracking page for job seekers
- [ ] Display application status (pending, reviewed, rejected, accepted)
- [ ] Add ability to withdraw applications

## Employer Dashboard
- [ ] Create employer onboarding page
- [ ] Build "Post New Job" form with validation
- [ ] Create job management page listing employer's posted jobs
- [ ] Implement edit and delete job functionality
- [ ] Add job status management (active, closed, draft)

## Employer Application Management
- [ ] Build applications received page
- [ ] Display candidate profiles and resumes
- [ ] Implement application status updates (reviewed, rejected, accepted)
- [ ] Add notes/feedback for candidates
- [ ] Create candidate filtering and search

## Authentication & Authorization
- [ ] Set up role-based access control (employer vs job seeker)
- [ ] Implement protected routes based on user role
- [ ] Add role selection on signup/first login
- [ ] Prevent unauthorized access to dashboards

## Testing & Polish
- [ ] Write vitest tests for core features
- [ ] Optimize responsive design for mobile
- [ ] Add loading states and error handling
- [ ] Implement empty states for lists
- [ ] Final design polish and consistency check
