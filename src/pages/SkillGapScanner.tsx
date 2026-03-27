import { AppLayout } from '@/components/layout';
import { useApp } from '@/contexts/AppContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Target, Clock, TrendingUp, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import { SkillGap, SkillGapAnalysis } from '@/types';
import { cn, generateUUID } from '@/lib/utils';
import { TARGET_ROLES } from '@/lib/constants';

const COMMON_ROLES = [
  { value: 'frontend-engineer', label: 'Frontend Engineer', skills: ['React', 'TypeScript', 'CSS', 'Testing', 'Performance'] },
  { value: 'backend-engineer', label: 'Backend Engineer', skills: ['Node.js', 'Python', 'SQL', 'API Design', 'System Design'] },
  { value: 'fullstack-engineer', label: 'Full Stack Engineer', skills: ['React', 'Node.js', 'SQL', 'Docker', 'CI/CD'] },
  { value: 'data-engineer', label: 'Data Engineer', skills: ['Python', 'SQL', 'ETL', 'Data Modeling', 'Cloud'] },
  { value: 'ml-engineer', label: 'ML Engineer', skills: ['Python', 'ML Frameworks', 'NLP', 'Deep Learning', 'MLOps'] },
];

export default function SkillGapScanner() {
  const { skillGapAnalyses, setSkillGapAnalyses, stats, projects, profile } = useApp();
  const [selectedRole, setSelectedRole] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [analyzing, setAnalyzing] = useState(false);

  const latestAnalysis = skillGapAnalyses.length > 0 
    ? skillGapAnalyses[skillGapAnalyses.length - 1] 
    : null;

  const analyzeGaps = async () => {
    if (!selectedRole && !jobDescription) return;

    setAnalyzing(true);
    await new Promise(resolve => setTimeout(resolve, 1500));

    const roleInfo = COMMON_ROLES.find(r => r.value === selectedRole);
    const requiredSkills = roleInfo?.skills || ['Communication', 'Problem Solving', 'Teamwork'];

    // Simulate current skill levels based on user activity
    const userSkills = new Map<string, number>();
    
    // Add skills from completed projects
    projects.filter(p => p.status === 'completed').forEach(project => {
      project.skills.forEach(skill => {
        userSkills.set(skill, Math.min((userSkills.get(skill) || 0) + 20, 100));
      });
    });

    // Add skills from DSA practice
    if (stats.totalProblemsSolved > 50) {
      userSkills.set('Problem Solving', 80);
      userSkills.set('Algorithms', 70);
    } else if (stats.totalProblemsSolved > 20) {
      userSkills.set('Problem Solving', 50);
      userSkills.set('Algorithms', 40);
    }

    const gaps: SkillGap[] = requiredSkills.map(skill => {
      const current = userSkills.get(skill) || Math.floor(Math.random() * 40);
      const required = Math.floor(Math.random() * 20) + 70; // 70-90
      const gap = required - current;
      
      return {
        skill,
        currentLevel: current,
        requiredLevel: required,
        priority: gap > 50 ? 'high' : gap > 30 ? 'medium' : 'low',
        estimatedHours: Math.round(gap * 0.5),
      };
    });

    // Sort by priority
    gaps.sort((a, b) => {
      const priorityOrder = { high: 0, medium: 1, low: 2 };
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    });

    const overallReadiness = Math.round(
      gaps.reduce((acc, g) => acc + (g.currentLevel / g.requiredLevel) * 100, 0) / gaps.length
    );

    const analysis: SkillGapAnalysis = {
      id: generateUUID(),
      targetRole: roleInfo?.label || 'Custom Role',
      jobDescription: jobDescription || undefined,
      gaps,
      overallReadiness: Math.min(overallReadiness, 100),
      analyzedAt: new Date().toISOString(),
    };

    setSkillGapAnalyses([...skillGapAnalyses, analysis]);
    setAnalyzing(false);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-destructive bg-destructive/10 border-destructive/20';
      case 'medium': return 'text-warning bg-warning/10 border-warning/20';
      case 'low': return 'text-success bg-success/10 border-success/20';
      default: return '';
    }
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Skill Gap Scanner</h2>
          <p className="text-muted-foreground">
            Compare your skills against job requirements and identify gaps
          </p>
        </div>

        {/* Input Form */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Analyze Skills</CardTitle>
            <CardDescription>
              Select a role or paste a job description to analyze
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Target Role</label>
              <Select value={selectedRole} onValueChange={setSelectedRole}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a role" />
                </SelectTrigger>
                <SelectContent>
                  {COMMON_ROLES.map((role) => (
                    <SelectItem key={role.value} value={role.value}>
                      {role.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">Or</span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Paste Job Description</label>
              <Textarea
                placeholder="Paste the job description here..."
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                rows={4}
              />
            </div>

            <Button 
              className="w-full" 
              onClick={analyzeGaps}
              disabled={analyzing || (!selectedRole && !jobDescription)}
            >
              <Search className={cn("h-4 w-4 mr-2", analyzing && "animate-spin")} />
              {analyzing ? 'Analyzing...' : 'Scan Skill Gaps'}
            </Button>
          </CardContent>
        </Card>

        {/* Analysis Results */}
        {latestAnalysis && (
          <div className="grid gap-6 md:grid-cols-3">
            {/* Overall Readiness */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Overall Readiness
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <span className={cn(
                    "text-4xl font-bold",
                    latestAnalysis.overallReadiness >= 70 ? 'text-success' : 
                    latestAnalysis.overallReadiness >= 40 ? 'text-warning' : 'text-destructive'
                  )}>
                    {latestAnalysis.overallReadiness}%
                  </span>
                  <p className="text-sm text-muted-foreground mt-2">
                    for {latestAnalysis.targetRole}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Total Hours */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Estimated Learning Time
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3">
                  <Clock className="h-8 w-8 text-primary" />
                  <div>
                    <span className="text-3xl font-bold">
                      {latestAnalysis.gaps.reduce((acc, g) => acc + g.estimatedHours, 0)}
                    </span>
                    <span className="text-muted-foreground ml-1">hours</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* High Priority Gaps */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  High Priority Skills
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3">
                  <AlertCircle className="h-8 w-8 text-destructive" />
                  <div>
                    <span className="text-3xl font-bold">
                      {latestAnalysis.gaps.filter(g => g.priority === 'high').length}
                    </span>
                    <span className="text-muted-foreground ml-1">skills to focus on</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Detailed Gaps */}
            <Card className="md:col-span-3">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  Skill Gap Analysis
                </CardTitle>
                <CardDescription>
                  Detailed breakdown of your skills vs requirements
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {latestAnalysis.gaps.map((gap, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="font-medium">{gap.skill}</span>
                          <span className={cn(
                            "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium border",
                            getPriorityColor(gap.priority)
                          )}>
                            {gap.priority} priority
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span className="text-muted-foreground">{gap.estimatedHours}h</span>
                        </div>
                      </div>
                      <div className="relative h-3 bg-muted rounded-full overflow-hidden">
                        <div
                          className="absolute inset-y-0 left-0 bg-primary/30 rounded-full"
                          style={{ width: `${gap.requiredLevel}%` }}
                        />
                        <div
                          className={cn(
                            "absolute inset-y-0 left-0 rounded-full transition-all",
                            gap.currentLevel >= gap.requiredLevel * 0.8 ? 'bg-success' :
                            gap.currentLevel >= gap.requiredLevel * 0.5 ? 'bg-warning' : 'bg-primary'
                          )}
                          style={{ width: `${gap.currentLevel}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Current: {gap.currentLevel}%</span>
                        <span>Required: {gap.requiredLevel}%</span>
                      </div>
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
