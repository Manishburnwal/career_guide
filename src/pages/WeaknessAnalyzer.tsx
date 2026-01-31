import { AppLayout } from '@/components/layout';
import { useApp } from '@/contexts/AppContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { DSA_TOPICS } from '@/lib/constants';
import { Brain, TrendingDown, AlertTriangle, Target, Lightbulb } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function WeaknessAnalyzer() {
  const { stats, weaknessAnalysis, setWeaknessAnalysis, problems } = useApp();

  const analyzeWeaknesses = () => {
    // Calculate weakness scores for each topic
    const topicAnalysis = DSA_TOPICS.map(topicInfo => {
      const topicProblems = problems.filter(p => p.topic === topicInfo.value);
      const solved = topicProblems.filter(p => p.solved);
      const totalTime = topicProblems.reduce((acc, p) => acc + p.timeSpent, 0);
      const avgTime = topicProblems.length > 0 ? totalTime / topicProblems.length : 0;
      const successRate = topicProblems.length > 0 
        ? (solved.length / topicProblems.length) * 100 
        : 0;
      
      // Score calculation: more problems + higher success rate = higher score
      const countScore = Math.min(topicProblems.length / 10, 1) * 50;
      const successScore = successRate * 0.5;
      const score = Math.round(countScore + successScore);

      return {
        topic: topicInfo.value,
        score,
        problemsSolved: solved.length,
        avgTimeSpent: Math.round(avgTime),
        successRate: Math.round(successRate),
      };
    });

    // Find avoided topics (0 problems)
    const avoidedTopics = topicAnalysis
      .filter(t => t.problemsSolved === 0)
      .map(t => t.topic);

    // Find weak topics (low score)
    const weakTopics = topicAnalysis
      .filter(t => t.score < 50 && t.problemsSolved > 0)
      .sort((a, b) => a.score - b.score);

    // Generate recommendations
    const recommendations: string[] = [];
    
    if (avoidedTopics.length > 0) {
      const topicLabels = avoidedTopics.slice(0, 3).map(t => 
        DSA_TOPICS.find(dt => dt.value === t)?.label
      ).join(', ');
      recommendations.push(`Start practicing ${topicLabels} - you haven't attempted any problems yet.`);
    }

    weakTopics.slice(0, 2).forEach(weak => {
      const topicLabel = DSA_TOPICS.find(t => t.value === weak.topic)?.label;
      if (weak.successRate < 50) {
        recommendations.push(`Focus on understanding ${topicLabel} concepts - your success rate is ${weak.successRate}%.`);
      } else if (weak.avgTimeSpent > 45) {
        recommendations.push(`Practice more ${topicLabel} problems to improve speed - averaging ${weak.avgTimeSpent} minutes per problem.`);
      }
    });

    if (stats.problemsByDifficulty.hard < stats.problemsByDifficulty.easy * 0.2) {
      recommendations.push('Challenge yourself with more hard problems to build confidence.');
    }

    if (recommendations.length === 0) {
      recommendations.push('Great job! Keep up the consistent practice across all topics.');
    }

    setWeaknessAnalysis({
      weakTopics: topicAnalysis.filter(t => t.score < 70).sort((a, b) => a.score - b.score) as any,
      avoidedTopics: avoidedTopics as any,
      recommendations,
      analyzedAt: new Date().toISOString(),
    });
  };

  const getScoreColor = (score: number) => {
    if (score >= 70) return 'text-success';
    if (score >= 40) return 'text-warning';
    return 'text-destructive';
  };

  const getProgressColor = (score: number) => {
    if (score >= 70) return 'bg-success';
    if (score >= 40) return 'bg-warning';
    return 'bg-destructive';
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">AI Weakness Analyzer</h2>
            <p className="text-muted-foreground">
              Identify patterns in your learning and get personalized recommendations
            </p>
          </div>
          <Button onClick={analyzeWeaknesses}>
            <Brain className="h-4 w-4 mr-2" />
            Analyze Weaknesses
          </Button>
        </div>

        {!weaknessAnalysis ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-16 text-center">
              <div className="rounded-full bg-primary/10 p-4 mb-4">
                <Brain className="h-12 w-12 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Ready to Analyze</h3>
              <p className="text-muted-foreground max-w-md mb-6">
                Click the button above to analyze your coding patterns and identify areas for improvement.
              </p>
              <Button onClick={analyzeWeaknesses}>
                Start Analysis
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {/* Weak Topics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <TrendingDown className="h-5 w-5 text-warning" />
                  Weak Topics
                </CardTitle>
                <CardDescription>
                  Topics that need more practice
                </CardDescription>
              </CardHeader>
              <CardContent>
                {weaknessAnalysis.weakTopics.length === 0 ? (
                  <p className="text-center text-muted-foreground py-4">
                    No weak topics detected. Great work!
                  </p>
                ) : (
                  <div className="space-y-4">
                    {weaknessAnalysis.weakTopics.slice(0, 5).map((topic, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">
                            {DSA_TOPICS.find(t => t.value === topic.topic)?.label}
                          </span>
                          <span className={cn("font-bold", getScoreColor(topic.score))}>
                            {topic.score}%
                          </span>
                        </div>
                        <Progress value={topic.score} className="h-2" />
                        <div className="flex gap-4 text-xs text-muted-foreground">
                          <span>{topic.problemsSolved} solved</span>
                          <span>{topic.successRate}% success</span>
                          <span>{topic.avgTimeSpent}m avg</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Avoided Topics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <AlertTriangle className="h-5 w-5 text-destructive" />
                  Avoided Topics
                </CardTitle>
                <CardDescription>
                  Topics you haven't practiced yet
                </CardDescription>
              </CardHeader>
              <CardContent>
                {weaknessAnalysis.avoidedTopics.length === 0 ? (
                  <p className="text-center text-muted-foreground py-4">
                    You've practiced all topics. Keep it up!
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {weaknessAnalysis.avoidedTopics.map((topic, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center rounded-full bg-destructive/10 px-3 py-1 text-sm font-medium text-destructive border border-destructive/20"
                      >
                        {DSA_TOPICS.find(t => t.value === topic)?.label}
                      </span>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Recommendations */}
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Lightbulb className="h-5 w-5 text-warning" />
                  AI Recommendations
                </CardTitle>
                <CardDescription>
                  Personalized suggestions to improve your skills
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {weaknessAnalysis.recommendations.map((rec, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 rounded-lg border p-4"
                    >
                      <Target className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                      <p>{rec}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
