import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Zap, Users, Briefcase, Clock, TrendingUp, Check } from "lucide-react";

const stats = [
  { label: "Active Jobs", value: "0", icon: Briefcase },
  { label: "Candidates", value: "0", icon: Users },
  { label: "Time Saved", value: "0 hrs", icon: Clock },
  { label: "Efficiency", value: "—", icon: TrendingUp },
];

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <nav className="bg-card border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center">
                <Zap className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">
                Recruiter<span className="text-primary">AI</span>
              </span>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/">Back to Home</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Welcome Section */}
      <div className="gradient-hero py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center">
              <Check className="w-8 h-8 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-1">
                Whenever you're ready, I'll take it from here.
              </h1>
              <p className="text-muted-foreground">
                Post a role and I'll handle the rest.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-card rounded-xl p-6 border border-border shadow-sm"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                </div>
                <p className="text-2xl font-bold text-foreground mb-1">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-xl font-bold text-foreground mb-6">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card rounded-xl p-6 border border-border hover:border-primary/50 transition-colors cursor-pointer group">
            <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Briefcase className="w-6 h-6 text-primary-foreground" />
            </div>
            <h3 className="font-bold text-foreground mb-2">Post a Job</h3>
            <p className="text-sm text-muted-foreground">
              Create a new job posting and let AI find the best candidates.
            </p>
          </div>

          <div className="bg-card rounded-xl p-6 border border-border hover:border-primary/50 transition-colors cursor-pointer group">
            <div className="w-12 h-12 rounded-xl gradient-accent flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Users className="w-6 h-6 text-foreground" />
            </div>
            <h3 className="font-bold text-foreground mb-2">Import Candidates</h3>
            <p className="text-sm text-muted-foreground">
              Upload resumes or import from your existing ATS.
            </p>
          </div>

          <div className="bg-card rounded-xl p-6 border border-border hover:border-primary/50 transition-colors cursor-pointer group">
            <div className="w-12 h-12 rounded-xl bg-accent-purple flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <TrendingUp className="w-6 h-6 text-foreground" />
            </div>
            <h3 className="font-bold text-foreground mb-2">View Analytics</h3>
            <p className="text-sm text-muted-foreground">
              Track your hiring metrics and AI performance.
            </p>
          </div>
        </div>
      </div>

      {/* Empty State */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="bg-card rounded-xl border border-border p-12 text-center">
          <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
            <Briefcase className="w-10 h-10 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-bold text-foreground mb-2">
            No candidates yet.
          </h3>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Post a role and I'll take it from there.
          </p>
          <Button variant="hero">
            Create First Job
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
