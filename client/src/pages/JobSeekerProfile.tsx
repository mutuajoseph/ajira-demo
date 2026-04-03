import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useLocation } from "wouter";
import { Briefcase, Upload, LogOut } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { useState } from "react";

export default function JobSeekerProfile() {
  const [, navigate] = useLocation();
  const { user, logout } = useAuth();
  const [bio, setBio] = useState("");

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-border sticky top-0 bg-background/95">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/jobs")}>
            <Briefcase className="w-6 h-6 text-accent" />
            <h1 className="text-xl font-bold text-foreground">Ajira</h1>
          </div>
          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => navigate("/applications")}>
              My Applications
            </Button>
            <Button variant="ghost" onClick={() => logout()}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </nav>

      <section className="container py-12">
        <h1 className="text-3xl font-bold text-foreground mb-8">My Profile</h1>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <Card className="p-6 border border-border">
              <h2 className="text-xl font-bold text-foreground mb-4">Profile Information</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Name</label>
                  <Input value={user?.name || ""} disabled className="bg-muted" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Email</label>
                  <Input value={user?.email || ""} disabled className="bg-muted" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Bio</label>
                  <textarea
                    className="w-full p-3 border border-border rounded-lg bg-background text-foreground"
                    rows={4}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Tell employers about yourself..."
                  />
                </div>
                <Button className="bg-accent hover:bg-accent/90">Save Profile</Button>
              </div>
            </Card>

            <Card className="p-6 border border-border">
              <h2 className="text-xl font-bold text-foreground mb-4">Resume</h2>
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground mb-4">Drag and drop your resume or click to upload</p>
                <Button variant="outline">Choose File</Button>
              </div>
            </Card>
          </div>

          <div>
            <Card className="p-6 border border-border">
              <h3 className="text-lg font-bold text-foreground mb-4">Profile Stats</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Applications Sent</p>
                  <p className="text-2xl font-bold text-accent">0</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Profile Views</p>
                  <p className="text-2xl font-bold text-accent">0</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
