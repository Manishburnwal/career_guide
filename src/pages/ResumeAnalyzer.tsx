import { AppLayout } from '@/components/layout';
import { useApp } from '@/contexts/AppContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { FileText, Upload, CheckCircle, AlertTriangle, XCircle, Lightbulb } from 'lucide-react';
import { useState, useRef } from 'react';
import { ResumeAnalysis } from '@/types';
import { cn, generateUUID } from '@/lib/utils';

export default function ResumeAnalyzer() {
  const { resumeAnalyses, addResumeAnalysis, profile } = useApp();
  const [analyzing, setAnalyzing] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const latestAnalysis = resumeAnalyses.length > 0 
    ? resumeAnalyses[resumeAnalyses.length - 1] 
    : null;

  const handleFileUpload = async (file: File) => {
    if (!file) return;

    setAnalyzing(true);

    // Simulate AI analysis (in real app, this would call an API)
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Generate mock analysis based on file
    const roleKeywords: Record<string, string[]> = {
      frontend: ['React', 'JavaScript', 'TypeScript', 'CSS', 'HTML', 'Redux', 'Next.js', 'Tailwind'],
      backend: ['Node.js', 'Python', 'Java', 'SQL', 'REST API', 'PostgreSQL', 'MongoDB', 'Docker'],
      fullstack: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'Docker', 'REST API', 'Git'],
      data: ['Python', 'SQL', 'Pandas', 'Machine Learning', 'Data Analysis', 'ETL', 'Tableau'],
      'ai-ml': ['Python', 'TensorFlow', 'PyTorch', 'Machine Learning', 'NLP', 'Deep Learning'],
    };

    const targetKeywords = profile ? roleKeywords[profile.targetRole] : roleKeywords.fullstack;
    const foundKeywords = targetKeywords.slice(0, Math.floor(Math.random() * 4) + 3);
    const missingKeywords = targetKeywords.filter(k => !foundKeywords.includes(k));

    const analysis: ResumeAnalysis = {
      id: generateUUID(),
      fileName: file.name,
      atsScore: Math.floor(Math.random() * 30) + 55, // 55-85
      keywordScore: Math.floor((foundKeywords.length / targetKeywords.length) * 100),
      sectionScores: {
        experience: Math.floor(Math.random() * 30) + 60,
        projects: Math.floor(Math.random() * 30) + 50,
        skills: Math.floor(Math.random() * 30) + 65,
        education: Math.floor(Math.random() * 20) + 75,
      },
      suggestions: [
        'Add quantifiable metrics to your project descriptions (e.g., "Improved load time by 40%")',
        'Include more action verbs at the start of bullet points',
        `Add missing keywords: ${missingKeywords.slice(0, 3).join(', ')}`,
        'Consider adding a brief professional summary at the top',
        'Ensure consistent formatting throughout the document',
      ],
      missingKeywords,
      weakDescriptions: [
        'Built a web application using React',
        'Worked on backend development',
      ],
      analyzedAt: new Date().toISOString(),
    };

    addResumeAnalysis(analysis);
    setAnalyzing(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files[0];
    if (file && (file.type === 'application/pdf' || file.name.endsWith('.docx'))) {
      handleFileUpload(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileUpload(file);
  };

  const getScoreIcon = (score: number) => {
    if (score >= 70) return <CheckCircle className="h-5 w-5 text-success" />;
    if (score >= 50) return <AlertTriangle className="h-5 w-5 text-warning" />;
    return <XCircle className="h-5 w-5 text-destructive" />;
  };

  const getScoreColor = (score: number) => {
    if (score >= 70) return 'text-success';
    if (score >= 50) return 'text-warning';
    return 'text-destructive';
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Resume Analyzer</h2>
          <p className="text-muted-foreground">
            Get AI-powered feedback on your resume for ATS optimization
          </p>
        </div>

        {/* Upload Area */}
        <Card>
          <CardContent className="pt-6">
            <div
              className={cn(
                "border-2 border-dashed rounded-lg p-8 text-center transition-colors",
                dragActive ? "border-primary bg-primary/5" : "border-border",
                analyzing && "opacity-50 pointer-events-none"
              )}
              onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
              onDragLeave={() => setDragActive(false)}
              onDrop={handleDrop}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.docx"
                className="hidden"
                onChange={handleFileChange}
              />
              <Upload className={cn("h-12 w-12 mx-auto mb-4", dragActive ? "text-primary" : "text-muted-foreground")} />
              <h3 className="text-lg font-medium mb-2">
                {analyzing ? 'Analyzing your resume...' : 'Upload your resume'}
              </h3>
              <p className="text-muted-foreground mb-4">
                Drag and drop a PDF or DOCX file, or click to browse
              </p>
              <Button 
                onClick={() => fileInputRef.current?.click()}
                disabled={analyzing}
              >
                {analyzing ? 'Analyzing...' : 'Choose File'}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Analysis Results */}
        {latestAnalysis && (
          <div className="grid gap-6 md:grid-cols-2">
            {/* ATS Score */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <FileText className="h-5 w-5 text-primary" />
                  ATS Compatibility Score
                </CardTitle>
                <CardDescription>
                  {latestAnalysis.fileName}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-6">
                  <span className={cn("text-5xl font-bold", getScoreColor(latestAnalysis.atsScore))}>
                    {latestAnalysis.atsScore}
                  </span>
                  <span className="text-2xl text-muted-foreground">/100</span>
                </div>
                <div className="space-y-4">
                  {Object.entries(latestAnalysis.sectionScores).map(([section, score]) => (
                    <div key={section} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="capitalize text-sm">{section}</span>
                        <div className="flex items-center gap-2">
                          {getScoreIcon(score)}
                          <span className={cn("font-medium", getScoreColor(score))}>
                            {score}%
                          </span>
                        </div>
                      </div>
                      <Progress value={score} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Keywords */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <AlertTriangle className="h-5 w-5 text-warning" />
                  Missing Keywords
                </CardTitle>
                <CardDescription>
                  Keywords to add for {profile?.targetRole || 'your target role'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {latestAnalysis.missingKeywords.length === 0 ? (
                  <p className="text-center text-muted-foreground py-4">
                    Great! All important keywords are present.
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {latestAnalysis.missingKeywords.map((keyword) => (
                      <span
                        key={keyword}
                        className="inline-flex items-center rounded-full bg-warning/10 px-3 py-1 text-sm font-medium text-warning border border-warning/20"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Suggestions */}
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Lightbulb className="h-5 w-5 text-warning" />
                  Improvement Suggestions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {latestAnalysis.suggestions.map((suggestion, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 rounded-lg border p-4"
                    >
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-primary shrink-0">
                        {index + 1}
                      </span>
                      <p>{suggestion}</p>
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
