import { AppLayout } from '@/components/layout';
import { useApp } from '@/contexts/AppContext';
import { Navigate } from 'react-router-dom';
import {
  ReadinessScoreCard,
  QuickStats,
  TodaysPlan,
  WeakAreasAlert,
  ProgressOverview,
} from '@/components/dashboard';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { onboardingCompleted, profile } = useApp();

  if (!onboardingCompleted) {
    return <Navigate to="/onboarding" replace />;
  }

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Welcome message */}
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">
              Welcome back{profile ? `, ${profile.targetRole === 'frontend' ? 'Frontend' : profile.targetRole === 'backend' ? 'Backend' : profile.targetRole === 'fullstack' ? 'Full Stack' : profile.targetRole === 'data' ? 'Data' : 'AI/ML'} Developer` : ''}!
            </h2>
            <p className="text-muted-foreground">
              Here's your career progress at a glance.
            </p>
          </div>
          <Button asChild>
            <Link to="/dsa-tracker">
              Log Problem <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Quick Stats */}
        <QuickStats />

        {/* Main Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Readiness Score */}
          <ReadinessScoreCard />

          {/* Today's Plan */}
          <TodaysPlan />

          {/* Weak Areas */}
          <WeakAreasAlert />
        </div>

        {/* Progress Charts */}
        <ProgressOverview />
      </div>
    </AppLayout>
  );
}
