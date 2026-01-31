import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useApp } from '@/contexts/AppContext';
import { AlertTriangle, TrendingDown } from 'lucide-react';
import { DSA_TOPICS } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

export function WeakAreasAlert() {
  const { stats, weaknessAnalysis } = useApp();

  // Identify weak areas from stats if no analysis exists
  const getWeakAreas = () => {
    if (weaknessAnalysis?.weakTopics) {
      return weaknessAnalysis.weakTopics
        .filter(t => t.score < 50)
        .slice(0, 3)
        .map(t => ({
          topic: DSA_TOPICS.find(dt => dt.value === t.topic)?.label || t.topic,
          score: t.score,
          solved: t.problemsSolved,
        }));
    }

    // Find topics with 0 or very few problems
    const allTopics = DSA_TOPICS.map(t => t.value);
    const weakTopics = allTopics
      .filter(topic => (stats.problemsByTopic[topic] || 0) < 3)
      .slice(0, 3)
      .map(topic => ({
        topic: DSA_TOPICS.find(t => t.value === topic)?.label || topic,
        score: Math.round(((stats.problemsByTopic[topic] || 0) / 10) * 100),
        solved: stats.problemsByTopic[topic] || 0,
      }));

    return weakTopics;
  };

  const weakAreas = getWeakAreas();

  if (weakAreas.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <AlertTriangle className="h-5 w-5 text-warning" />
            Weak Areas
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-6 text-center">
            <div className="rounded-full bg-success/10 p-3 mb-3">
              <TrendingDown className="h-6 w-6 text-success" />
            </div>
            <p className="text-muted-foreground">
              Great job! No weak areas detected.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <AlertTriangle className="h-5 w-5 text-warning" />
          Weak Areas
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {weakAreas.map((area, index) => (
            <div
              key={index}
              className="flex items-center justify-between rounded-lg border border-warning/20 bg-warning/5 p-3"
            >
              <div>
                <p className="font-medium">{area.topic}</p>
                <p className="text-xs text-muted-foreground">
                  {area.solved} problems solved
                </p>
              </div>
              <div className="text-right">
                <span className="text-lg font-bold text-warning">{area.score}%</span>
              </div>
            </div>
          ))}
        </div>
        <Button variant="outline" className="w-full mt-4" asChild>
          <Link to="/weakness-analyzer">Analyze Weaknesses</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
