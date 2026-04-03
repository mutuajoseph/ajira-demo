import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { Briefcase, LogOut, CheckCircle, Clock, XCircle } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";

export default function ApplicationTracker() {
  const [, navigate] = useLocation();
  const { logout } = useAuth();

  const applications = [
    {
      id: 1,
      jobTitle: "Senior React Developer",
      company: "TechCorp",
      status: "applied",
      appliedDate: "2026-03-28",
    },
    {
      id: 2,
      jobTitle: "Product Manager",
      company: "StartupXYZ",
      status: "reviewed",
      appliedDate: "2026-03-25",
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "applied":
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case "reviewed":
        return <CheckCircle className="w-5 h-5 text-blue-500" />;
      case "rejected":
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "applied":
        return "Applied";
      case "reviewed":
        return "Under Review";
      case "rejected":
        return "Not Selected";
      default:
        return status;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-border sticky top-0 bg-background/95">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/jobs")}>
            <Briefcase className="w-6 h-6 text-accent" />
            <h1 className="text-xl font-bold text-foreground">Ajira</h1>
          </div>
          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => navigate("/profile")}>
              My Profile
            </Button>
            <Button variant="ghost" onClick={() => logout()}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </nav>

      <section className="container py-12">
        <h1 className="text-3xl font-bold text-foreground mb-8">My Applications</h1>

        <div className="space-y-4">
          {applications.length > 0 ? (
            applications.map((app) => (
              <Card key={app.id} className="p-6 border border-border hover:shadow-md transition-all">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-foreground mb-1">{app.jobTitle}</h3>
                    <p className="text-muted-foreground mb-3">{app.company}</p>
                    <p className="text-sm text-muted-foreground">Applied on {app.appliedDate}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    {getStatusIcon(app.status)}
                    <span className="font-semibold text-foreground">{getStatusLabel(app.status)}</span>
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <Card className="p-8 border border-border text-center">
              <p className="text-muted-foreground mb-4">You haven't applied to any jobs yet</p>
              <Button className="bg-accent hover:bg-accent/90" onClick={() => navigate("/jobs")}>
                Browse Jobs
              </Button>
            </Card>
          )}
        </div>
      </section>
    </div>
  );
}
