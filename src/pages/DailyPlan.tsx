import { useMemo, useState } from 'react';
import { AppLayout } from '@/components/layout';
import { useApp } from '@/contexts/AppContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { DailyPlan as DailyPlanType, DailyTask, DSATopic } from '@/types';
import { DSA_TOPICS, DIFFICULTIES } from '@/lib/constants';
import { Calendar, Code2, BookOpen, RefreshCw, Sparkles, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function DailyPlan() {
  const { dailyPlans, setDailyPlans, profile, stats, weaknessAnalysis } = useApp();
  const [generating, setGenerating] = useState(false);

  const today = new Date().toISOString().split('T')[0];
  const todaysPlan = dailyPlans.find(p => p.date === today);

  const generatePlan = () => {
    setGenerating(true);

    // Determine difficulty based on skill level
    const getDifficulty = (): 'easy' | 'medium' | 'hard' => {
      if (!profile) return 'easy';
      if (profile.skillLevel === 'beginner') return 'easy';
      if (profile.skillLevel === 'intermediate') return 'medium';
      return Math.random() > 0.5 ? 'hard' : 'medium';
    };

    // Get a weak or random topic
    const getTopic = (): DSATopic => {
      if (weaknessAnalysis?.avoidedTopics?.length) {
        return weaknessAnalysis.avoidedTopics[0] as DSATopic;
      }
      if (weaknessAnalysis?.weakTopics?.length) {
        return weaknessAnalysis.weakTopics[0].topic;
      }
      const randomIndex = Math.floor(Math.random() * DSA_TOPICS.length);
      return DSA_TOPICS[randomIndex].value;
    };

    const topic = getTopic();
    const difficulty = getDifficulty();
    const topicLabel = DSA_TOPICS.find(t => t.value === topic)?.label || topic;
    const diffLabel = DIFFICULTIES.find(d => d.value === difficulty)?.label || difficulty;

    // Development task based on role
    const devTasks: Record<string, string> = {
      frontend: 'Build a responsive navigation component with mobile menu',
      backend: 'Create a REST API endpoint with proper error handling',
      fullstack: 'Implement a full CRUD feature with frontend and backend',
      data: 'Write a data processing script using Python/SQL',
      'ai-ml': 'Implement a simple ML model for classification',
    };

    const devTask = profile ? devTasks[profile.targetRole] : devTasks.fullstack;

    const tasks: DailyTask[] = [
      {
        id: crypto.randomUUID(),
        type: 'dsa',
        title: `Solve a ${diffLabel} ${topicLabel} problem`,
        description: `Practice ${topicLabel} concepts on LeetCode or HackerRank`,
        completed: false,
        topic,
        difficulty,
        estimatedTime: difficulty === 'easy' ? 20 : difficulty === 'medium' ? 40 : 60,
      },
      {
        id: crypto.randomUUID(),
        type: 'development',
        title: 'Development Task',
        description: devTask,
        completed: false,
        estimatedTime: 60,
      },
      {
        id: crypto.randomUUID(),
        type: 'revision',
        title: 'Review Previous Problems',
        description: 'Revisit 2-3 problems you solved earlier this week',
        completed: false,
        estimatedTime: 30,
      },
    ];

    const newPlan: DailyPlanType = {
      id: crypto.randomUUID(),
      date: today,
      tasks,
      completionRate: 0,
      createdAt: new Date().toISOString(),
    };

    // Remove old plan for today if exists, add new one
    const updatedPlans = dailyPlans.filter(p => p.date !== today);
    setDailyPlans([...updatedPlans, newPlan]);

    setTimeout(() => setGenerating(false), 500);
  };

  const toggleTask = (taskId: string) => {
    if (!todaysPlan) return;
    
    const updatedTasks = todaysPlan.tasks.map(t => 
      t.id === taskId ? { ...t, completed: !t.completed } : t
    );
    const completionRate = (updatedTasks.filter(t => t.completed).length / updatedTasks.length) * 100;
    
    const updatedPlans = dailyPlans.map(p => 
      p.id === todaysPlan.id 
        ? { ...p, tasks: updatedTasks, completionRate }
        : p
    );
    setDailyPlans(updatedPlans);
  };

  const getTaskIcon = (type: string) => {
    switch (type) {
      case 'dsa': return Code2;
      case 'development': return BookOpen;
      case 'revision': return RefreshCw;
      default: return Calendar;
    }
  };

  const getTaskColor = (type: string) => {
    switch (type) {
      case 'dsa': return 'text-primary bg-primary/10';
      case 'development': return 'text-accent bg-accent/10';
      case 'revision': return 'text-warning bg-warning/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  // Get last 7 days for weekly overview
  const weeklyData = useMemo(() => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const plan = dailyPlans.find(p => p.date === dateStr);
      days.push({
        date: dateStr,
        dayName: date.toLocaleDateString('en-US', { weekday: 'short' }),
        completionRate: plan?.completionRate || 0,
        hasPlan: !!plan,
      });
    }
    return days;
  }, [dailyPlans]);

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Daily Coding Plan</h2>
            <p className="text-muted-foreground">
              Your personalized learning schedule for today
            </p>
          </div>
          <Button onClick={generatePlan} disabled={generating}>
            <Sparkles className={cn("h-4 w-4 mr-2", generating && "animate-spin")} />
            {todaysPlan ? 'Regenerate Plan' : 'Generate Plan'}
          </Button>
        </div>

        {/* Weekly Overview */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Weekly Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between gap-2">
              {weeklyData.map((day) => (
                <div key={day.date} className="flex flex-col items-center gap-2 flex-1">
                  <span className="text-xs text-muted-foreground">{day.dayName}</span>
                  <div
                    className={cn(
                      "w-10 h-10 rounded-lg flex items-center justify-center text-sm font-medium transition-colors",
                      day.date === today && "ring-2 ring-primary",
                      day.completionRate === 100
                        ? "bg-success text-success-foreground"
                        : day.completionRate > 0
                        ? "bg-warning/20 text-warning"
                        : day.hasPlan
                        ? "bg-muted text-muted-foreground"
                        : "bg-muted/50 text-muted-foreground/50"
                    )}
                  >
                    {day.completionRate === 100 ? (
                      <Check className="h-5 w-5" />
                    ) : (
                      `${Math.round(day.completionRate)}%`
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Today's Plan */}
        {!todaysPlan ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-16 text-center">
              <div className="rounded-full bg-primary/10 p-4 mb-4">
                <Calendar className="h-12 w-12 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No Plan for Today</h3>
              <p className="text-muted-foreground max-w-md mb-6">
                Generate a personalized daily plan based on your goals and weak areas.
              </p>
              <Button onClick={generatePlan}>
                <Sparkles className="h-4 w-4 mr-2" />
                Generate Today's Plan
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {todaysPlan.tasks.map((task) => {
              const Icon = getTaskIcon(task.type);
              const colorClass = getTaskColor(task.type);
              
              return (
                <Card
                  key={task.id}
                  className={cn(
                    "transition-all",
                    task.completed && "opacity-60"
                  )}
                >
                  <CardContent className="flex items-start gap-4 p-4">
                    <Checkbox
                      checked={task.completed}
                      onCheckedChange={() => toggleTask(task.id)}
                      className="mt-1"
                    />
                    <div className={cn("rounded-lg p-2", colorClass)}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className={cn(
                        "font-medium",
                        task.completed && "line-through text-muted-foreground"
                      )}>
                        {task.title}
                      </h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        {task.description}
                      </p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                        <span>{task.estimatedTime} min</span>
                        {task.topic && (
                          <span className="capitalize">
                            {DSA_TOPICS.find(t => t.value === task.topic)?.label}
                          </span>
                        )}
                        {task.difficulty && (
                          <span className={cn(
                            "capitalize",
                            task.difficulty === 'easy' && "text-success",
                            task.difficulty === 'medium' && "text-warning",
                            task.difficulty === 'hard' && "text-destructive"
                          )}>
                            {task.difficulty}
                          </span>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
