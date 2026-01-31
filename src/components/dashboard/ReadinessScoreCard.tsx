import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useApp } from '@/contexts/AppContext';
import { cn } from '@/lib/utils';

export function ReadinessScoreCard() {
  const { readinessScore, stats, resumeAnalyses, projects } = useApp();

  // Calculate a dynamic score if none exists
  const calculateScore = () => {
    if (readinessScore) return readinessScore.overall;

    let dsaScore = 0;
    let projectScore = 0;
    let resumeScore = 0;
    let consistencyScore = 0;

    // DSA Coverage (30%) - based on problems solved and topic coverage
    const topicsCovered = Object.keys(stats.problemsByTopic).length;
    const totalTopics = 20;
    const topicCoverage = (topicsCovered / totalTopics) * 100;
    const problemCount = Math.min(stats.totalProblemsSolved / 100, 1) * 100;
    dsaScore = (topicCoverage * 0.5 + problemCount * 0.5);

    // Project Quality (25%)
    const completedProjects = projects.filter(p => p.status === 'completed').length;
    projectScore = Math.min(completedProjects / 3, 1) * 100;

    // Resume Strength (25%)
    if (resumeAnalyses.length > 0) {
      const latestAnalysis = resumeAnalyses[resumeAnalyses.length - 1];
      resumeScore = latestAnalysis.atsScore;
    }

    // Consistency (20%)
    const streakBonus = Math.min(stats.currentStreak / 30, 1) * 50;
    const avgBonus = Math.min(stats.dailyAverage / 3, 1) * 50;
    consistencyScore = streakBonus + avgBonus;

    return Math.round(
      dsaScore * 0.30 +
      projectScore * 0.25 +
      resumeScore * 0.25 +
      consistencyScore * 0.20
    );
  };

  const score = calculateScore();
  const scoreColor = score >= 70 ? 'text-success' : score >= 40 ? 'text-warning' : 'text-destructive';
  const progressColor = score >= 70 ? 'bg-success' : score >= 40 ? 'bg-warning' : 'bg-destructive';

  return (
    <Card className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5" />
      <CardHeader className="relative pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          Interview Readiness
        </CardTitle>
      </CardHeader>
      <CardContent className="relative">
        <div className="flex items-end gap-2">
          <span className={cn("text-5xl font-bold tracking-tight", scoreColor)}>
            {score}
          </span>
          <span className="text-2xl text-muted-foreground mb-1">%</span>
        </div>
        <div className="mt-4">
          <Progress 
            value={score} 
            className="h-2"
          />
          <style>{`
            [data-slot="progress-indicator"] {
              background-color: ${score >= 70 ? 'hsl(var(--success))' : score >= 40 ? 'hsl(var(--warning))' : 'hsl(var(--destructive))'};
            }
          `}</style>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          {score < 40 && "Keep building your skills - you're just getting started!"}
          {score >= 40 && score < 70 && "Good progress! Focus on weak areas to improve."}
          {score >= 70 && "Great job! You're well-prepared for interviews."}
        </p>
      </CardContent>
    </Card>
  );
}
