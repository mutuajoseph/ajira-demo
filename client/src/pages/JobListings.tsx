import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { MapPin, Briefcase, DollarSign, Search } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";

export default function JobListings() {
  const [, navigate] = useLocation();
  const { isAuthenticated } = useAuth();
  const [searchTitle, setSearchTitle] = useState("");
  const [searchLocation, setSearchLocation] = useState("");
  const [selectedJobType, setSelectedJobType] = useState<string>("");

  // TODO: Add tRPC query for jobs
  // const { data: jobs, isLoading } = trpc.jobs.list.useQuery({
  //   title: searchTitle,
  //   location: searchLocation,
  //   jobType: selectedJobType || undefined,
  // });

  // Mock data for now
  const jobs = [
    {
      id: 1,
      title: "Senior React Developer",
      description: "We're looking for an experienced React developer to join our team.",
      location: "San Francisco, CA",
      jobType: "full-time",
      salaryMin: "120000",
      salaryMax: "160000",
      createdAt: new Date(),
    },
    {
      id: 2,
      title: "Product Manager",
      description: "Lead product strategy and development for our growing platform.",
      location: "New York, NY",
      jobType: "full-time",
      salaryMin: "130000",
      salaryMax: "170000",
      createdAt: new Date(),
    },
    {
      id: 3,
      title: "UI/UX Designer",
      description: "Design beautiful and intuitive user experiences.",
      location: "Remote",
      jobType: "full-time",
      salaryMin: "90000",
      salaryMax: "130000",
      createdAt: new Date(),
    },
  ];

  const handleJobClick = (jobId: number) => {
    navigate(`/jobs/${jobId}`);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border sticky top-0 bg-background/95 backdrop-blur">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/")}>
            <Briefcase className="w-6 h-6 text-accent" />
            <h1 className="text-xl font-bold text-foreground">Ajira</h1>
          </div>
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <Button variant="ghost" onClick={() => navigate("/profile")}>
                  My Profile
                </Button>
                <Button variant="ghost" onClick={() => navigate("/applications")}>
                  Applications
                </Button>
              </>
            ) : (
              <Button asChild>
                <a href="/sign-in">Sign In</a>
              </Button>
            )}
          </div>
        </div>
      </nav>

      {/* Search & Filter Section */}
      <section className="bg-card border-b border-border py-8">
        <div className="container">
          <h2 className="text-3xl font-bold text-foreground mb-8">Find Your Next Opportunity</h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search by Title */}
            <div className="relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Job title or keyword"
                value={searchTitle}
                onChange={(e) => setSearchTitle(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Search by Location */}
            <div className="relative">
              <MapPin className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Location"
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Filter by Job Type */}
          <Select value={selectedJobType || "all"} onValueChange={(val) => setSelectedJobType(val === "all" ? "" : val)}>
            <SelectTrigger>
              <SelectValue placeholder="Job Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="full-time">Full-time</SelectItem>
                <SelectItem value="part-time">Part-time</SelectItem>
                <SelectItem value="contract">Contract</SelectItem>
                <SelectItem value="internship">Internship</SelectItem>
              </SelectContent>
            </Select>

            {/* Search Button */}
            <Button className="bg-accent hover:bg-accent/90 w-full">
              <Search className="w-4 h-4 mr-2" />
              Search
            </Button>
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="container py-12">
        <div className="grid gap-6">
          {jobs.length > 0 ? (
            jobs.map((job) => (
              <Card
                key={job.id}
                className="p-6 hover:shadow-lg transition-all cursor-pointer border border-border hover:border-accent/50"
                onClick={() => handleJobClick(job.id)}
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground mb-2">{job.title}</h3>
                    <p className="text-muted-foreground mb-4 line-clamp-2">{job.description}</p>

                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {job.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Briefcase className="w-4 h-4" />
                        <span className="capitalize">{job.jobType}</span>
                      </div>
                      {job.salaryMin && (
                        <div className="flex items-center gap-1">
                          <DollarSign className="w-4 h-4" />
                          ${Number(job.salaryMin).toLocaleString()} - ${Number(job.salaryMax).toLocaleString()}
                        </div>
                      )}
                    </div>
                  </div>

                  <Button className="bg-accent hover:bg-accent/90 whitespace-nowrap">
                    View Details
                  </Button>
                </div>
              </Card>
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No jobs found. Try adjusting your search filters.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
