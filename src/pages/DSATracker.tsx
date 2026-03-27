import { useState } from 'react';
import { generateUUID } from '@/lib/utils';
import { AppLayout } from '@/components/layout';
import { useApp } from '@/contexts/AppContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { DSA_TOPICS, DIFFICULTIES, PLATFORMS } from '@/lib/constants';
import { DSAProblem, DSATopic, Difficulty, Platform } from '@/types';
import { Plus, Calendar, Clock, Code2, Trash2 } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

export default function DSATracker() {
  const { problems, addProblem, deleteProblem } = useApp();
  const [isAdding, setIsAdding] = useState(false);
  
  // Form state
  const [name, setName] = useState('');
  const [topic, setTopic] = useState<DSATopic | ''>('');
  const [difficulty, setDifficulty] = useState<Difficulty | ''>('');
  const [platform, setPlatform] = useState<Platform | ''>('');
  const [timeSpent, setTimeSpent] = useState('');
  const [solved, setSolved] = useState(true);
  const [notes, setNotes] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const resetForm = () => {
    setName('');
    setTopic('');
    setDifficulty('');
    setPlatform('');
    setTimeSpent('');
    setSolved(true);
    setNotes('');
    setDate(new Date().toISOString().split('T')[0]);
    setIsAdding(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !topic || !difficulty || !platform) return;

    const problem: DSAProblem = {
      id: generateUUID(),
      name,
      topic: topic as DSATopic,
      difficulty: difficulty as Difficulty,
      platform: platform as Platform,
      timeSpent: parseInt(timeSpent) || 0,
      solved,
      notes: notes || undefined,
      date,
      createdAt: new Date().toISOString(),
    };

    addProblem(problem);
    resetForm();
  };

  const getDifficultyBadge = (diff: Difficulty) => {
    const colors = {
      easy: 'bg-success/10 text-success border-success/20',
      medium: 'bg-warning/10 text-warning border-warning/20',
      hard: 'bg-destructive/10 text-destructive border-destructive/20',
    };
    return colors[diff];
  };

  const sortedProblems = [...problems].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">DSA Progress Tracker</h2>
            <p className="text-muted-foreground">
              Track your coding practice and visualize your progress
            </p>
          </div>
          {!isAdding && (
            <Button onClick={() => setIsAdding(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Log Problem
            </Button>
          )}
        </div>

        {/* Add Problem Form */}
        {isAdding && (
          <Card className="animate-scale-in">
            <CardHeader>
              <CardTitle className="text-lg">Log a New Problem</CardTitle>
              <CardDescription>
                Add details about the problem you just solved
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Problem Name</Label>
                    <Input
                      id="name"
                      placeholder="e.g., Two Sum"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="date">Date</Label>
                    <Input
                      id="date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label>Topic</Label>
                    <Select value={topic} onValueChange={(v) => setTopic(v as DSATopic)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select topic" />
                      </SelectTrigger>
                      <SelectContent>
                        {DSA_TOPICS.map((t) => (
                          <SelectItem key={t.value} value={t.value}>
                            {t.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Difficulty</Label>
                    <Select value={difficulty} onValueChange={(v) => setDifficulty(v as Difficulty)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select difficulty" />
                      </SelectTrigger>
                      <SelectContent>
                        {DIFFICULTIES.map((d) => (
                          <SelectItem key={d.value} value={d.value}>
                            {d.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Platform</Label>
                    <Select value={platform} onValueChange={(v) => setPlatform(v as Platform)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select platform" />
                      </SelectTrigger>
                      <SelectContent>
                        {PLATFORMS.map((p) => (
                          <SelectItem key={p.value} value={p.value}>
                            {p.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="timeSpent">Time Spent (minutes)</Label>
                    <Input
                      id="timeSpent"
                      type="number"
                      placeholder="e.g., 30"
                      value={timeSpent}
                      onChange={(e) => setTimeSpent(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2 flex items-end">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="solved"
                        checked={solved}
                        onCheckedChange={(checked) => setSolved(checked as boolean)}
                      />
                      <Label htmlFor="solved" className="cursor-pointer">
                        Successfully solved
                      </Label>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Notes (optional)</Label>
                  <Textarea
                    id="notes"
                    placeholder="Key insights, approach used, what you learned..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                  />
                </div>

                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={resetForm}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={!name || !topic || !difficulty || !platform}>
                    Add Problem
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Problems Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Code2 className="h-5 w-5 text-primary" />
              Problem History
            </CardTitle>
            <CardDescription>
              {problems.length} problems logged
            </CardDescription>
          </CardHeader>
          <CardContent>
            {problems.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Code2 className="h-12 w-12 text-muted-foreground/50 mb-4" />
                <p className="text-muted-foreground mb-4">No problems logged yet</p>
                <Button onClick={() => setIsAdding(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Log Your First Problem
                </Button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Problem</TableHead>
                      <TableHead>Topic</TableHead>
                      <TableHead>Difficulty</TableHead>
                      <TableHead>Platform</TableHead>
                      <TableHead>Time</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead className="w-[50px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sortedProblems.slice(0, 20).map((problem) => (
                      <TableRow key={problem.id}>
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            {problem.solved ? (
                              <div className="w-2 h-2 rounded-full bg-success" />
                            ) : (
                              <div className="w-2 h-2 rounded-full bg-destructive" />
                            )}
                            {problem.name}
                          </div>
                        </TableCell>
                        <TableCell>
                          {DSA_TOPICS.find(t => t.value === problem.topic)?.label}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className={getDifficultyBadge(problem.difficulty)}>
                            {problem.difficulty}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {PLATFORMS.find(p => p.value === problem.platform)?.label}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            {problem.timeSpent}m
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Calendar className="h-3 w-3" />
                            {format(new Date(problem.date), 'MMM d')}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-destructive"
                            onClick={() => deleteProblem(problem.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
