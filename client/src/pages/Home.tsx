import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { Briefcase, Users, ArrowRight, CheckCircle2 } from "lucide-react";

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const [, navigate] = useLocation();

  if (isAuthenticated && user?.role) {
    // Redirect authenticated users to their dashboard
    if (user.role === "employer") {
      navigate("/dashboard");
    } else {
      navigate("/jobs");
    }
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Briefcase className="w-6 h-6 text-accent" />
            <h1 className="text-xl font-bold text-foreground">Ajira</h1>
          </div>
          {!isAuthenticated && (
            <Button asChild>
              <a href="/sign-in">Sign In</a>
            </Button>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container py-20 md:py-32">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
            Find Your Perfect Job Match
          </h2>
          <p className="text-xl text-muted-foreground mb-12">
            Connect with opportunities that fit your skills and aspirations. Whether you're hiring or job hunting, Ajira makes it simple.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90">
              <a href="/sign-in">
                <Users className="w-5 h-5 mr-2" />
                I'm Looking for a Job
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="/sign-in">
                <Briefcase className="w-5 h-5 mr-2" />
                I'm Hiring
              </a>
            </Button>
          </div>

          {/* Browse Jobs CTA */}
          <Button asChild variant="ghost" className="text-accent hover:text-accent/80">
            <a href="/jobs" className="inline-flex items-center gap-2">
              Browse All Jobs <ArrowRight className="w-4 h-4" />
            </a>
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-card border-t border-border py-20">
        <div className="container">
          <h3 className="text-3xl font-bold text-center mb-16 text-foreground">How Ajira Works</h3>

          <div className="grid md:grid-cols-2 gap-12">
            {/* For Job Seekers */}
            <div className="space-y-6">
              <h4 className="text-2xl font-bold text-foreground flex items-center gap-3">
                <Users className="w-6 h-6 text-accent" />
                For Job Seekers
              </h4>

              <div className="space-y-4">
                <div className="flex gap-4">
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h5 className="font-semibold text-foreground mb-1">Create Your Profile</h5>
                    <p className="text-muted-foreground">Upload your resume and showcase your experience</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h5 className="font-semibold text-foreground mb-1">Browse & Search</h5>
                    <p className="text-muted-foreground">Find jobs by title, location, and type</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h5 className="font-semibold text-foreground mb-1">Apply & Track</h5>
                    <p className="text-muted-foreground">Submit applications and monitor their status</p>
                  </div>
                </div>
              </div>
            </div>

            {/* For Employers */}
            <div className="space-y-6">
              <h4 className="text-2xl font-bold text-foreground flex items-center gap-3">
                <Briefcase className="w-6 h-6 text-accent" />
                For Employers
              </h4>

              <div className="space-y-4">
                <div className="flex gap-4">
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h5 className="font-semibold text-foreground mb-1">Post Jobs</h5>
                    <p className="text-muted-foreground">Create and publish job listings in minutes</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h5 className="font-semibold text-foreground mb-1">Review Candidates</h5>
                    <p className="text-muted-foreground">View applications and candidate profiles</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h5 className="font-semibold text-foreground mb-1">Manage Hiring</h5>
                    <p className="text-muted-foreground">Update application status and communicate with candidates</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container py-20">
        <div className="bg-accent/5 border border-accent/20 rounded-lg p-12 text-center">
          <h3 className="text-3xl font-bold text-foreground mb-4">Ready to Get Started?</h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of job seekers and employers using Ajira to find the perfect match.
          </p>
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90">
            <a href="/sign-in">Sign In Now</a>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-8">
        <div className="container text-center text-muted-foreground">
          <p>&copy; 2026 Ajira Job Platform. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
