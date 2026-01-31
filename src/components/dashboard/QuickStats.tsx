import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useApp } from '@/contexts/AppContext';
import { Code2, Flame, Target, TrendingUp } from 'lucide-react';

export function QuickStats() {
  const { stats, profile, projects } = useApp();

  const statCards = [
    {
      title: 'Problems Solved',
      value: stats.totalProblemsSolved,
      icon: Code2,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      title: 'Current Streak',
      value: `${stats.currentStreak} days`,
      icon: Flame,
      color: 'text-warning',
      bgColor: 'bg-warning/10',
    },
    {
      title: 'Active Projects',
      value: projects.filter(p => p.status === 'in-progress').length,
      icon: Target,
      color: 'text-accent',
      bgColor: 'bg-accent/10',
    },
    {
      title: 'Daily Average',
      value: stats.dailyAverage,
      icon: TrendingUp,
      color: 'text-success',
      bgColor: 'bg-success/10',
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {statCards.map((stat) => (
        <Card key={stat.title} className="animate-fade-in">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <div className={`rounded-lg p-2 ${stat.bgColor}`}>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
