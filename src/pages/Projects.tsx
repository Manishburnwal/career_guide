import { AppLayout } from '@/components/layout';
import { useApp } from '@/contexts/AppContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Project } from '@/types';
import { FolderKanban, Github, Star, Clock, ArrowRight, Plus, ExternalLink } from 'lucide-react';
import { cn, generateUUID } from '@/lib/utils';
import { useState } from 'react';

// Sample project suggestions based on role
const PROJECT_SUGGESTIONS: Record<string, Project[]> = {
  frontend: [
    {
      id: '1',
      name: 'Personal Portfolio Website',
      description: 'A responsive portfolio showcasing your projects and skills',
      objective: 'Demonstrate frontend skills with modern design',
      difficulty: 'easy',
      skills: ['React', 'CSS', 'Responsive Design', 'Animation'],
      resumeImpact: 'high',
      status: 'suggested',
      progress: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '2',
      name: 'E-commerce Product Page',
      description: 'Interactive product page with cart functionality',
      objective: 'Show competency in state management and UX',
      difficulty: 'medium',
      skills: ['React', 'State Management', 'API Integration', 'UI/UX'],
      resumeImpact: 'high',
      status: 'suggested',
      progress: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '3',
      name: 'Real-time Chat Application',
      description: 'A chat app with real-time messaging using WebSockets',
      objective: 'Demonstrate real-time data handling skills',
      difficulty: 'hard',
      skills: ['React', 'WebSocket', 'Authentication', 'Database'],
      resumeImpact: 'high',
      status: 'suggested',
      progress: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ],
  backend: [
    {
      id: '1',
      name: 'RESTful API with Authentication',
      description: 'A secure REST API with JWT authentication',
      objective: 'Show backend architecture and security skills',
      difficulty: 'medium',
      skills: ['Node.js', 'Express', 'JWT', 'PostgreSQL'],
      resumeImpact: 'high',
      status: 'suggested',
      progress: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '2',
      name: 'URL Shortener Service',
      description: 'A scalable URL shortening service with analytics',
      objective: 'Demonstrate system design and optimization',
      difficulty: 'medium',
      skills: ['Node.js', 'Redis', 'Database Design', 'Analytics'],
      resumeImpact: 'medium',
      status: 'suggested',
      progress: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ],
  fullstack: [
    {
      id: '1',
      name: 'Task Management App',
      description: 'Full-stack Kanban board with drag-and-drop',
      objective: 'Show end-to-end development capabilities',
      difficulty: 'medium',
      skills: ['React', 'Node.js', 'PostgreSQL', 'Drag & Drop'],
      resumeImpact: 'high',
      status: 'suggested',
      progress: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '2',
      name: 'Blog Platform with CMS',
      description: 'A blog with admin dashboard and rich text editing',
      objective: 'Demonstrate full-stack and CMS skills',
      difficulty: 'hard',
      skills: ['React', 'Node.js', 'MongoDB', 'Rich Text', 'Auth'],
      resumeImpact: 'high',
      status: 'suggested',
      progress: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ],
  data: [
    {
      id: '1',
      name: 'Data Pipeline with ETL',
      description: 'Automated data pipeline for processing and analysis',
      objective: 'Show data engineering capabilities',
      difficulty: 'hard',
      skills: ['Python', 'SQL', 'ETL', 'Data Modeling'],
      resumeImpact: 'high',
      status: 'suggested',
      progress: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ],
  'ai-ml': [
    {
      id: '1',
      name: 'Sentiment Analysis API',
      description: 'ML-powered API for analyzing text sentiment',
      objective: 'Demonstrate ML deployment skills',
      difficulty: 'medium',
      skills: ['Python', 'ML', 'NLP', 'FastAPI'],
      resumeImpact: 'high',
      status: 'suggested',
      progress: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ],
};

export default function Projects() {
  const { projects, setProjects, updateProject, profile } = useApp();

  const suggestedProjects = profile ? PROJECT_SUGGESTIONS[profile.targetRole] || [] : [];
  const userProjects = projects.filter(p => p.status !== 'suggested');

  const addProject = (project: Project) => {
    const newProject = {
      ...project,
      id: generateUUID(),
      status: 'in-progress' as const,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setProjects([...projects, newProject]);
  };

  const updateProjectProgress = (id: string, progress: number) => {
    updateProject(id, { 
      progress, 
      status: progress === 100 ? 'completed' : 'in-progress',
      updatedAt: new Date().toISOString(),
    });
  };

  const getDifficultyBadge = (difficulty: string) => {
    const colors = {
      easy: 'bg-success/10 text-success border-success/20',
      medium: 'bg-warning/10 text-warning border-warning/20',
      hard: 'bg-destructive/10 text-destructive border-destructive/20',
    };
    return colors[difficulty as keyof typeof colors] || '';
  };

  const getImpactBadge = (impact: string) => {
    const colors = {
      low: 'bg-muted text-muted-foreground',
      medium: 'bg-info/10 text-info border-info/20',
      high: 'bg-primary/10 text-primary border-primary/20',
    };
    return colors[impact as keyof typeof colors] || '';
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Project-Based Career Mapping</h2>
          <p className="text-muted-foreground">
            Build resume-worthy projects aligned with your career goals
          </p>
        </div>

        {/* Active Projects */}
        {userProjects.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold mb-4">Your Projects</h3>
            <div className="grid gap-4 md:grid-cols-2">
              {userProjects.map((project) => (
                <Card key={project.id}>
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-lg">{project.name}</CardTitle>
                      <Badge variant="outline" className={getDifficultyBadge(project.difficulty)}>
                        {project.difficulty}
                      </Badge>
                    </div>
                    <CardDescription>{project.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="font-medium">{project.progress}%</span>
                        </div>
                        <Progress value={project.progress} className="h-2" />
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {project.skills.map((skill) => (
                          <Badge key={skill} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        {[25, 50, 75, 100].map((value) => (
                          <Button
                            key={value}
                            variant={project.progress >= value ? "default" : "outline"}
                            size="sm"
                            onClick={() => updateProjectProgress(project.id, value)}
                          >
                            {value}%
                          </Button>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Suggested Projects */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Recommended Projects</h3>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {suggestedProjects.map((project) => (
              <Card key={project.id} className="flex flex-col">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-base">{project.name}</CardTitle>
                    <Badge variant="outline" className={getDifficultyBadge(project.difficulty)}>
                      {project.difficulty}
                    </Badge>
                  </div>
                  <CardDescription className="text-sm">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <div className="space-y-3 flex-1">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Objective</p>
                      <p className="text-sm">{project.objective}</p>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {project.skills.map((skill) => (
                        <Badge key={skill} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <Star className="h-4 w-4 text-warning" />
                      <span className="text-sm">
                        <span className="text-muted-foreground">Resume Impact:</span>{' '}
                        <span className={cn(
                          "font-medium capitalize",
                          project.resumeImpact === 'high' && "text-primary",
                          project.resumeImpact === 'medium' && "text-info",
                        )}>
                          {project.resumeImpact}
                        </span>
                      </span>
                    </div>
                  </div>
                  <Button className="w-full mt-4" onClick={() => addProject(project)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Start Project
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
