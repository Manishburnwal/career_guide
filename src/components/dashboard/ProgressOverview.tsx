import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useApp } from '@/contexts/AppContext';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { DSA_TOPICS } from '@/lib/constants';

const COLORS = [
  'hsl(var(--chart-1))',
  'hsl(var(--chart-2))',
  'hsl(var(--chart-3))',
  'hsl(var(--chart-4))',
  'hsl(var(--chart-5))',
  'hsl(var(--chart-6))',
  'hsl(var(--primary))',
  'hsl(var(--accent))',
];

export function ProgressOverview() {
  const { stats } = useApp();

  // Prepare topic distribution data
  const topicData = Object.entries(stats.problemsByTopic)
    .filter(([_, count]) => count > 0)
    .map(([topic, count]) => ({
      name: DSA_TOPICS.find(t => t.value === topic)?.label || topic,
      value: count,
    }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 8);

  // Difficulty distribution data
  const difficultyData = [
    { name: 'Easy', value: stats.problemsByDifficulty.easy, color: 'hsl(var(--success))' },
    { name: 'Medium', value: stats.problemsByDifficulty.medium, color: 'hsl(var(--warning))' },
    { name: 'Hard', value: stats.problemsByDifficulty.hard, color: 'hsl(var(--destructive))' },
  ].filter(d => d.value > 0);

  const hasData = topicData.length > 0 || difficultyData.length > 0;

  if (!hasData) {
    return (
      <Card className="col-span-full lg:col-span-2">
        <CardHeader>
          <CardTitle className="text-lg">Progress Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-12 text-center">
            <div>
              <p className="text-muted-foreground mb-2">No problems logged yet</p>
              <p className="text-sm text-muted-foreground">
                Start tracking your DSA progress to see insights here
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="col-span-full lg:col-span-2">
      <CardHeader>
        <CardTitle className="text-lg">Progress Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6 md:grid-cols-2">
          {/* Topic Distribution */}
          <div>
            <h4 className="text-sm font-medium text-muted-foreground mb-4">Topics Covered</h4>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={topicData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={70}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {topicData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend 
                    layout="vertical" 
                    align="right" 
                    verticalAlign="middle"
                    wrapperStyle={{ fontSize: '12px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Difficulty Distribution */}
          <div>
            <h4 className="text-sm font-medium text-muted-foreground mb-4">Difficulty Breakdown</h4>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={difficultyData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={70}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {difficultyData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend 
                    layout="vertical" 
                    align="right" 
                    verticalAlign="middle"
                    wrapperStyle={{ fontSize: '12px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
