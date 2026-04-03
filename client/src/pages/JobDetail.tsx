import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { MapPin, Briefcase, DollarSign, ArrowLeft, Share2 } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { useState } from "react";

export default function JobDetail() {
  const [, navigate] = useLocation();
  const { isAuthenticated, user } = useAuth();
  const [showApplicationForm, setShowApplicationForm] = useState(false);

  // Mock job data - in real app, fetch from URL params
  const job = {
    id: 1,
    title: "Senior React Developer",
    description: "We're looking for an experienced React developer to join our team.",
    fullDescription: `
      We are seeking a talented Senior React Developer to join our growing engineering team. 
      You will work on building scalable, high-performance web applications used by millions of users.
      
      Responsibilities:
      - Design and implement React components and applications
      - Collaborate with product and design teams
      - Write clean, maintainable code
      - Mentor junior developers
      - Participate in code reviews
      
      Requirements:
      - 5+ years of React experience
      - Strong JavaScript/TypeScript skills
      - Experience with state management (Redux, Zustand)
      - Understanding of web performance optimization
      - Excellent communication skills
    `,
    location: "San Francisco, CA",
    jobType: "full-time",
    salaryMin: "120000",
    salaryMax: "160000",
    createdAt: new Date(),
    companyName: "TechCorp",
  };

  const handleApply = () => {
    if (!isAuthenticated) {
      window.location.href = "/sign-in";
      return;
    }

    if (user?.role === "employer") {
      alert("Employers cannot apply for jobs");
      return;
    }

    setShowApplicationForm(true);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border sticky top-0 bg-background/95 backdrop-blur">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate("/jobs")}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/")}>
              <Briefcase className="w-6 h-6 text-accent" />
              <h1 className="text-xl font-bold text-foreground">Ajira</h1>
            </div>
          </div>
        </div>
      </nav>

      {/* Job Header */}
      <section className="bg-card border-b border-border py-12">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-foreground mb-4">{job.title}</h1>
              <p className="text-xl text-muted-foreground mb-6">{job.companyName}</p>

              <div className="flex flex-wrap gap-6 text-muted-foreground mb-8">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-accent" />
                  {job.location}
                </div>
                <div className="flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-accent" />
                  <span className="capitalize">{job.jobType}</span>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-accent" />
                  ${Number(job.salaryMin).toLocaleString()} - ${Number(job.salaryMax).toLocaleString()}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 md:w-64">
              <Button size="lg" className="bg-accent hover:bg-accent/90 w-full" onClick={handleApply}>
                Apply Now
              </Button>
              <Button size="lg" variant="outline" className="w-full">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Job Details */}
      <section className="container py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="md:col-span-2">
            <Card className="p-8 border border-border">
              <h2 className="text-2xl font-bold text-foreground mb-6">Job Description</h2>
              <div className="prose prose-sm max-w-none">
                <p className="text-muted-foreground whitespace-pre-line leading-relaxed">
                  {job.fullDescription}
                </p>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="p-6 border border-border">
              <h3 className="text-lg font-bold text-foreground mb-4">Job Overview</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Job Type</p>
                  <p className="font-semibold text-foreground capitalize">{job.jobType}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Location</p>
                  <p className="font-semibold text-foreground">{job.location}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Salary Range</p>
                  <p className="font-semibold text-foreground">
                    ${Number(job.salaryMin).toLocaleString()} - ${Number(job.salaryMax).toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Posted</p>
                  <p className="font-semibold text-foreground">
                    {job.createdAt.toLocaleDateString()}
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 border border-border bg-accent/5">
              <h3 className="text-lg font-bold text-foreground mb-4">Ready to Apply?</h3>
              <p className="text-sm text-muted-foreground mb-6">
                Click the button below to submit your application. Make sure your profile is up to date!
              </p>
              <Button size="lg" className="bg-accent hover:bg-accent/90 w-full" onClick={handleApply}>
                Apply Now
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* Application Form Modal */}
      {showApplicationForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md border border-border">
            <div className="p-6">
              <h2 className="text-2xl font-bold text-foreground mb-4">Apply for This Job</h2>
              <p className="text-muted-foreground mb-6">
                Your profile information will be sent to the employer.
              </p>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Cover Letter (Optional)
                  </label>
                  <textarea
                    className="w-full p-3 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    rows={4}
                    placeholder="Tell us why you're interested in this role..."
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" className="flex-1" onClick={() => setShowApplicationForm(false)}>
                  Cancel
                </Button>
                <Button className="flex-1 bg-accent hover:bg-accent/90">
                  Submit Application
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
