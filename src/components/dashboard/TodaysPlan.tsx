import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { useApp } from '@/contexts/AppContext';
import { Calendar, Code2, BookOpen, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

export function TodaysPlan() {
  const { dailyPlans, setDailyPlans } = useApp();
  
  const today = new Date().toISOString().split('T')[0];
  const todaysPlan = dailyPlans.find(p => p.date === today);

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

  if (!todaysPlan || todaysPlan.tasks.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Calendar className="h-5 w-5 text-primary" />
            Today's Plan
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <Calendar className="h-12 w-12 text-muted-foreground/50 mb-4" />
            <p className="text-muted-foreground mb-4">No plan for today yet</p>
            <Button asChild>
              <Link to="/daily-plan">Generate Plan</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Calendar className="h-5 w-5 text-primary" />
            Today's Plan
          </CardTitle>
          <span className="text-sm text-muted-foreground">
            {todaysPlan.tasks.filter(t => t.completed).length}/{todaysPlan.tasks.length} done
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {todaysPlan.tasks.map((task) => {
            const Icon = getTaskIcon(task.type);
            return (
              <div
                key={task.id}
                className="flex items-start gap-3 rounded-lg border p-3 transition-colors hover:bg-muted/50"
              >
                <Checkbox
                  checked={task.completed}
                  onCheckedChange={() => toggleTask(task.id)}
                  className="mt-0.5"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 text-muted-foreground" />
                    <span className={task.completed ? 'line-through text-muted-foreground' : ''}>
                      {task.title}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{task.description}</p>
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap">
                  {task.estimatedTime}m
                </span>
              </div>
            );
          })}
        </div>
        <Button variant="outline" className="w-full mt-4" asChild>
          <Link to="/daily-plan">View Full Plan</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
