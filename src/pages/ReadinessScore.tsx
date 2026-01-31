import { AppLayout } from '@/components/layout';
import { useApp } from '@/contexts/AppContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Trophy, Code2, FolderKanban, FileText, Flame, TrendingUp, Target } from 'lucide-react';
import { cn } from '@/lib/utils';
import { READINESS_WEIGHTS } from '@/lib/constants';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function ReadinessScore() {
  const { stats, projects, resumeAnalyses, dailyPlans, readinessScore } = useApp();

  // Calculate individual scores
  const calculateDSAScore = () => {
    const topicsCovered = Object.keys(stats.problemsByTopic).length;
    const totalTopics = 20;
    const topicCoverage = (topicsCovered / totalTopics) * 100;
    const problemCount = Math.min(stats.totalProblemsSolved / 100, 1) * 100;
    const difficultyBalance = 
      (stats.problemsByDifficulty.easy * 1 + 
       stats.problemsByDifficulty.medium * 2 + 
       stats.problemsByDifficulty.hard * 3) / 
      Math.max(stats.totalProblemsSolved, 1) / 3 * 100;
    
    return Math.round((topicCoverage * 0.4 + problemCount * 0.3 + difficultyBalance * 0.3));
  };

  const calculateProjectScore = () => {
    const completedProjects = projects.filter(p => p.status === 'completed');
    const highImpact = completedProjects.filter(p => p.resumeImpact === 'high').length;
    const mediumImpact = completedProjects.filter(p => p.resumeImpact === 'medium').length;
    
    const score = Math.min(
      (highImpact * 40 + mediumImpact * 20 + completedProjects.length * 10),
      100
    );
    return Math.round(score);
  };

  const calculateResumeScore = () => {
    if (resumeAnalyses.length === 0) return 0;
    const latest = resumeAnalyses[resumeAnalyses.length - 1];
    return latest.atsScore;
  };

  const calculateConsistencyScore = () => {
    const streakBonus = Math.min(stats.currentStreak / 30, 1) * 40;
    const avgBonus = Math.min(stats.dailyAverage / 3, 1) * 30;
    const plansCompleted = dailyPlans.filter(p => p.completionRate === 100).length;
    const planBonus = Math.min(plansCompleted / 7, 1) * 30;
    
    return Math.round(streakBonus + avgBonus + planBonus);
  };

  const dsaScore = calculateDSAScore();
  const projectScore = calculateProjectScore();
  const resumeScore = calculateResumeScore();
  const consistencyScore = calculateConsistencyScore();

  const overallScore = Math.round(
    dsaScore * READINESS_WEIGHTS.dsaCoverage +
    projectScore * READINESS_WEIGHTS.projectQuality +
    resumeScore * READINESS_WEIGHTS.resumeStrength +
    consistencyScore * READINESS_WEIGHTS.consistency
  );

  const scoreComponents = [
    {
      name: 'DSA Coverage',
      score: dsaScore,
      weight: 30,
      icon: Code2,
      color: 'text-primary',
      description: 'Topic coverage and problem count',
    },
    {
      name: 'Project Quality',
      score: projectScore,
      weight: 25,
      icon: FolderKanban,
      color: 'text-accent',
      description: 'Completed resume-worthy projects',
    },
    {
      name: 'Resume Strength',
      score: resumeScore,
      weight: 25,
      icon: FileText,
      color: 'text-info',
      description: 'ATS compatibility and keywords',
    },
    {
      name: 'Consistency',
      score: consistencyScore,
      weight: 20,
      icon: Flame,
      color: 'text-warning',
      description: 'Streaks and daily plan completion',
    },
  ];

  // Mock historical data for chart
  const historicalData = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    return {
      date: date.toLocaleDateString('en-US', { weekday: 'short' }),
      score: Math.max(0, overallScore - (6 - i) * 3 + Math.floor(Math.random() * 5)),
    };
  });

  const getScoreColor = (score: number) => {
    if (score >= 70) return 'text-success';
    if (score >= 40) return 'text-warning';
    return 'text-destructive';
  };

  const getScoreMessage = (score: number) => {
    if (score >= 80) return "Outstanding! You're interview-ready!";
    if (score >= 60) return "Great progress! Keep pushing forward.";
    if (score >= 40) return "Good start! Focus on weak areas.";
    return "Just getting started. Build your foundation!";
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Interview Readiness Score</h2>
          <p className="text-muted-foreground">
            Your unified metric for interview preparation
          </p>
        </div>

        {/* Main Score */}
        <Card className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
          <CardContent className="relative pt-8 pb-8">
            <div className="flex flex-col items-center text-center">
              <div className="rounded-full bg-primary/10 p-4 mb-4">
                <Trophy className="h-12 w-12 text-primary" />
              </div>
              <div className="mb-4">
                <span className={cn("text-7xl font-bold tracking-tight", getScoreColor(overallScore))}>
                  {overallScore}
                </span>
                <span className="text-3xl text-muted-foreground">%</span>
              </div>
              <p className="text-lg font-medium mb-2">{getScoreMessage(overallScore)}</p>
              <Progress value={overallScore} className="w-full max-w-md h-3" />
            </div>
          </CardContent>
        </Card>

        {/* Score Components */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {scoreComponents.map((component) => (
            <Card key={component.name}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <component.icon className={cn("h-5 w-5", component.color)} />
                  <span className="text-xs text-muted-foreground">{component.weight}%</span>
                </div>
                <CardTitle className="text-sm font-medium">{component.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-end gap-2">
                  <span className={cn("text-3xl font-bold", getScoreColor(component.score))}>
                    {component.score}
                  </span>
                  <span className="text-muted-foreground mb-1">/100</span>
                </div>
                <Progress value={component.score} className="h-2 mt-3" />
                <p className="text-xs text-muted-foreground mt-2">{component.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trend Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <TrendingUp className="h-5 w-5 text-primary" />
              Score Trend
            </CardTitle>
            <CardDescription>Your progress over the last 7 days</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={historicalData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="date" 
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                  />
                  <YAxis 
                    domain={[0, 100]} 
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="score" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={2}
                    dot={{ fill: 'hsl(var(--primary))' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Tips */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Target className="h-5 w-5 text-primary" />
              Tips to Improve
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {dsaScore < 50 && (
                <div className="flex items-start gap-3 rounded-lg border p-4">
                  <Code2 className="h-5 w-5 text-primary mt-0.5" />
                  <p>Solve more DSA problems across different topics to improve coverage.</p>
                </div>
              )}
              {projectScore < 50 && (
                <div className="flex items-start gap-3 rounded-lg border p-4">
                  <FolderKanban className="h-5 w-5 text-accent mt-0.5" />
                  <p>Complete at least 2-3 high-impact projects for your resume.</p>
                </div>
              )}
              {resumeScore < 50 && (
                <div className="flex items-start gap-3 rounded-lg border p-4">
                  <FileText className="h-5 w-5 text-info mt-0.5" />
                  <p>Upload your resume for analysis and apply the suggested improvements.</p>
                </div>
              )}
              {consistencyScore < 50 && (
                <div className="flex items-start gap-3 rounded-lg border p-4">
                  <Flame className="h-5 w-5 text-warning mt-0.5" />
                  <p>Build a consistent daily practice habit to improve your streak.</p>
                </div>
              )}
              {overallScore >= 70 && (
                <div className="flex items-start gap-3 rounded-lg border border-success/20 bg-success/5 p-4">
                  <Trophy className="h-5 w-5 text-success mt-0.5" />
                  <p>You're doing great! Keep maintaining your current momentum.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
