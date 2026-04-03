import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { Briefcase, LogOut, CheckCircle, XCircle, Clock } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { useState } from "react";

export default function EmployerApplications() {
  const [, navigate] = useLocation();
  const { logout } = useAuth();
  const [selectedStatus, setSelectedStatus] = useState<string>("");

  const applications = [
    {
      id: 1,
      jobTitle: "Senior React Developer",
      candidateName: "John Doe",
      candidateEmail: "john@example.com",
      status: "applied",
      appliedDate: "2026-03-28",
    },
    {
      id: 2,
      jobTitle: "Senior React Developer",
      candidateName: "Jane Smith",
      candidateEmail: "jane@example.com",
      status: "reviewed",
      appliedDate: "2026-03-27",
    },
    {
      id: 3,
      jobTitle: "Product Manager",
      candidateName: "Bob Johnson",
      candidateEmail: "bob@example.com",
      status: "applied",
      appliedDate: "2026-03-26",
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
        return "New";
      case "reviewed":
        return "Reviewed";
      case "rejected":
        return "Rejected";
      default:
        return status;
    }
  };

  const filteredApplications = selectedStatus
    ? applications.filter((app) => app.status === selectedStatus)
    : applications;

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-border sticky top-0 bg-background/95">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/dashboard")}>
            <Briefcase className="w-6 h-6 text-accent" />
            <h1 className="text-xl font-bold text-foreground">Ajira</h1>
          </div>
          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => navigate("/dashboard")}>
              My Jobs
            </Button>
            <Button variant="ghost" onClick={() => logout()}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </nav>

      <section className="container py-12">
        <h1 className="text-3xl font-bold text-foreground mb-8">Applications</h1>

        <div className="mb-6 flex gap-2">
          <Button
            variant={selectedStatus === "" ? "default" : "outline"}
            onClick={() => setSelectedStatus("")}
            className={selectedStatus === "" ? "bg-accent hover:bg-accent/90" : ""}
          >
            All
          </Button>
          <Button
            variant={selectedStatus === "applied" ? "default" : "outline"}
            onClick={() => setSelectedStatus("applied")}
            className={selectedStatus === "applied" ? "bg-accent hover:bg-accent/90" : ""}
          >
            New
          </Button>
          <Button
            variant={selectedStatus === "reviewed" ? "default" : "outline"}
            onClick={() => setSelectedStatus("reviewed")}
            className={selectedStatus === "reviewed" ? "bg-accent hover:bg-accent/90" : ""}
          >
            Reviewed
          </Button>
        </div>

        <div className="space-y-4">
          {filteredApplications.length > 0 ? (
            filteredApplications.map((app) => (
              <Card key={app.id} className="p-6 border border-border">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-foreground mb-1">{app.candidateName}</h3>
                    <p className="text-muted-foreground mb-2">{app.jobTitle}</p>
                    <p className="text-sm text-muted-foreground mb-3">{app.candidateEmail}</p>
                    <p className="text-xs text-muted-foreground">Applied: {app.appliedDate}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(app.status)}
                      <span className="font-semibold text-foreground">{getStatusLabel(app.status)}</span>
                    </div>
                    <Button variant="outline" size="sm">
                      View Profile
                    </Button>
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <Card className="p-8 border border-border text-center">
              <p className="text-muted-foreground">No applications found</p>
            </Card>
          )}
        </div>
      </section>
    </div>
  );
}
