import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { Users, Briefcase, ArrowRight } from "lucide-react";
import { useState } from "react";

export default function RoleSelection() {
  const [, navigate] = useLocation();
  const [isLoading, setIsLoading] = useState(false);

  const handleSelectRole = async (role: "user" | "employer") => {
    setIsLoading(true);
    // TODO: Update user role in database
    setTimeout(() => {
      if (role === "employer") {
        navigate("/dashboard");
      } else {
        navigate("/jobs");
      }
    }, 500);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Welcome to Ajira</h1>
          <p className="text-xl text-muted-foreground">What would you like to do?</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="p-8 border-2 border-border hover:border-accent/50 cursor-pointer transition-all">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-accent" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-3">Find a Job</h2>
              <p className="text-muted-foreground mb-8">Browse jobs and apply to positions</p>
              <Button
                size="lg"
                className="w-full bg-accent hover:bg-accent/90"
                disabled={isLoading}
                onClick={() => handleSelectRole("user")}
              >
                Continue
              </Button>
            </div>
          </Card>

          <Card className="p-8 border-2 border-border hover:border-accent/50 cursor-pointer transition-all">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mb-6">
                <Briefcase className="w-8 h-8 text-accent" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-3">Post Jobs</h2>
              <p className="text-muted-foreground mb-8">Hire and manage candidates</p>
              <Button
                size="lg"
                className="w-full bg-accent hover:bg-accent/90"
                disabled={isLoading}
                onClick={() => handleSelectRole("employer")}
              >
                Continue
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
