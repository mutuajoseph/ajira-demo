import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { Briefcase, LogOut, Plus, Edit2, Trash2 } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";

export default function EmployerDashboard() {
  const [, navigate] = useLocation();
  const { logout } = useAuth();

  const jobs = [
    {
      id: 1,
      title: "Senior React Developer",
      location: "San Francisco, CA",
      status: "active",
      applications: 5,
      createdDate: "2026-03-20",
    },
    {
      id: 2,
      title: "Product Manager",
      location: "New York, NY",
      status: "active",
      applications: 3,
      createdDate: "2026-03-15",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-border sticky top-0 bg-background/95">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/")}>
            <Briefcase className="w-6 h-6 text-accent" />
            <h1 className="text-xl font-bold text-foreground">Ajira</h1>
          </div>
          <div className="flex gap-3">
            <Button className="bg-accent hover:bg-accent/90" onClick={() => navigate("/post-job")}>
              <Plus className="w-4 h-4 mr-2" />
              Post Job
            </Button>
            <Button variant="ghost" onClick={() => navigate("/applications")}>
              Applications
            </Button>
            <Button variant="ghost" onClick={() => logout()}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </nav>

      <section className="container py-12">
        <h1 className="text-3xl font-bold text-foreground mb-8">My Jobs</h1>

        <div className="space-y-4">
          {jobs.map((job) => (
            <Card key={job.id} className="p-6 border border-border">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-foreground mb-1">{job.title}</h3>
                  <p className="text-muted-foreground mb-3">{job.location}</p>
                  <div className="flex gap-6 text-sm text-muted-foreground">
                    <span>Status: <span className="text-accent font-semibold capitalize">{job.status}</span></span>
                    <span>{job.applications} applications</span>
                    <span>Posted: {job.createdDate}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => navigate(`/edit-job/${job.id}`)}>
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {jobs.length === 0 && (
          <Card className="p-8 border border-border text-center">
            <p className="text-muted-foreground mb-4">You haven't posted any jobs yet</p>
            <Button className="bg-accent hover:bg-accent/90" onClick={() => navigate("/post-job")}>
              Post Your First Job
            </Button>
          </Card>
        )}
      </section>
    </div>
  );
}
