import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { SignIn, SignUp } from "@clerk/clerk-react";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { useAuth } from "./_core/hooks/useAuth";
import Home from "./pages/Home";
import JobListings from "./pages/JobListings";
import JobDetail from "./pages/JobDetail";
import JobSeekerProfile from "./pages/JobSeekerProfile";
import ApplicationTracker from "./pages/ApplicationTracker";
import EmployerDashboard from "./pages/EmployerDashboard";
import PostJob from "./pages/PostJob";
import EmployerApplications from "./pages/EmployerApplications";
import RoleSelection from "./pages/RoleSelection";

function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <SignIn signUpUrl="/sign-up" />
    </div>
  );
}

function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <SignUp signInUrl="/sign-in" />
    </div>
  );
}

function Router() {
  const [location] = useLocation();
  if (location === "/sign-in" || location === "/sign-up") {
    return (
      <Switch>
        <Route path="/sign-in" component={SignInPage} />
        <Route path="/sign-up" component={SignUpPage} />
      </Switch>
    );
  }

  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent"></div>
      </div>
    );
  }

  return (
    <Switch>
      {/* Public routes */}
      <Route path="/" component={Home} />
      <Route path="/jobs" component={JobListings} />
      <Route path="/jobs/:id" component={JobDetail} />

      {/* Role selection for new users */}
      {user && !user.role && <Route path="/select-role" component={RoleSelection} />}

      {/* Job Seeker routes */}
      {user && (user.role === "user" || !user.role) && (
        <>
          <Route path="/profile" component={JobSeekerProfile} />
          <Route path="/applications" component={ApplicationTracker} />
        </>
      )}

      {/* Employer routes */}
      {user && user.role === "employer" && (
        <>
          <Route path="/dashboard" component={EmployerDashboard} />
          <Route path="/post-job" component={PostJob} />
          <Route path="/edit-job/:id" component={PostJob} />
          <Route path="/applications" component={EmployerApplications} />
        </>
      )}

      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
