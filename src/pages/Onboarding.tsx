import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/contexts/AppContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { TARGET_ROLES, SKILL_LEVELS, TIMELINES } from '@/lib/constants';
import { UserProfile } from '@/types';
import { cn, generateUUID } from '@/lib/utils';
import { ArrowLeft, ArrowRight, Check, Code2, Sparkles } from 'lucide-react';

type Step = 'role' | 'skill' | 'timeline' | 'complete';

export default function Onboarding() {
  const navigate = useNavigate();
  const { setProfile, setOnboardingCompleted } = useApp();
  
  const [step, setStep] = useState<Step>('role');
  const [selectedRole, setSelectedRole] = useState<UserProfile['targetRole'] | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<UserProfile['skillLevel'] | null>(null);
  const [selectedTimeline, setSelectedTimeline] = useState<UserProfile['targetTimeline'] | null>(null);

  const steps: Step[] = ['role', 'skill', 'timeline', 'complete'];
  const currentStepIndex = steps.indexOf(step);
  const progress = ((currentStepIndex + 1) / steps.length) * 100;

  const canProceed = () => {
    switch (step) {
      case 'role': return selectedRole !== null;
      case 'skill': return selectedSkill !== null;
      case 'timeline': return selectedTimeline !== null;
      default: return true;
    }
  };

  const handleNext = () => {
    if (step === 'role') setStep('skill');
    else if (step === 'skill') setStep('timeline');
    else if (step === 'timeline') setStep('complete');
  };

  const handleBack = () => {
    if (step === 'skill') setStep('role');
    else if (step === 'timeline') setStep('skill');
    else if (step === 'complete') setStep('timeline');
  };

  const handleComplete = () => {
    if (!selectedRole || !selectedSkill || !selectedTimeline) return;

    const profile: UserProfile = {
      id: generateUUID(),
      targetRole: selectedRole,
      skillLevel: selectedSkill,
      targetTimeline: selectedTimeline,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setProfile(profile);
    setOnboardingCompleted(true);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary mb-4">
            <Code2 className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Welcome to Career Hub</h1>
          <p className="text-muted-foreground">
            Let's personalize your learning journey
          </p>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <Progress value={progress} className="h-2" />
          <div className="flex justify-between mt-2 text-xs text-muted-foreground">
            <span>Role</span>
            <span>Skill Level</span>
            <span>Timeline</span>
            <span>Complete</span>
          </div>
        </div>

        {/* Step Content */}
        <Card className="animate-scale-in">
          {step === 'role' && (
            <>
              <CardHeader>
                <CardTitle>What's your target role?</CardTitle>
                <CardDescription>
                  This helps us tailor your learning path and project recommendations.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3">
                  {TARGET_ROLES.map((role) => (
                    <button
                      key={role.value}
                      onClick={() => setSelectedRole(role.value as UserProfile['targetRole'])}
                      className={cn(
                        "flex items-center justify-between p-4 rounded-lg border transition-all text-left",
                        selectedRole === role.value
                          ? "border-primary bg-primary/5 ring-2 ring-primary"
                          : "border-border hover:border-primary/50 hover:bg-muted/50"
                      )}
                    >
                      <span className="font-medium">{role.label}</span>
                      {selectedRole === role.value && (
                        <Check className="h-5 w-5 text-primary" />
                      )}
                    </button>
                  ))}
                </div>
              </CardContent>
            </>
          )}

          {step === 'skill' && (
            <>
              <CardHeader>
                <CardTitle>What's your current skill level?</CardTitle>
                <CardDescription>
                  Be honest – this helps us suggest appropriate challenges.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3">
                  {SKILL_LEVELS.map((level) => (
                    <button
                      key={level.value}
                      onClick={() => setSelectedSkill(level.value as UserProfile['skillLevel'])}
                      className={cn(
                        "flex flex-col items-start p-4 rounded-lg border transition-all text-left",
                        selectedSkill === level.value
                          ? "border-primary bg-primary/5 ring-2 ring-primary"
                          : "border-border hover:border-primary/50 hover:bg-muted/50"
                      )}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className="font-medium">{level.label}</span>
                        {selectedSkill === level.value && (
                          <Check className="h-5 w-5 text-primary" />
                        )}
                      </div>
                      <span className="text-sm text-muted-foreground mt-1">
                        {level.description}
                      </span>
                    </button>
                  ))}
                </div>
              </CardContent>
            </>
          )}

          {step === 'timeline' && (
            <>
              <CardHeader>
                <CardTitle>When do you want to be interview-ready?</CardTitle>
                <CardDescription>
                  We'll adjust the intensity of your daily plans accordingly.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3">
                  {TIMELINES.map((timeline) => (
                    <button
                      key={timeline.value}
                      onClick={() => setSelectedTimeline(timeline.value as UserProfile['targetTimeline'])}
                      className={cn(
                        "flex flex-col items-start p-4 rounded-lg border transition-all text-left",
                        selectedTimeline === timeline.value
                          ? "border-primary bg-primary/5 ring-2 ring-primary"
                          : "border-border hover:border-primary/50 hover:bg-muted/50"
                      )}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className="font-medium">{timeline.label}</span>
                        {selectedTimeline === timeline.value && (
                          <Check className="h-5 w-5 text-primary" />
                        )}
                      </div>
                      <span className="text-sm text-muted-foreground mt-1">
                        {timeline.description}
                      </span>
                    </button>
                  ))}
                </div>
              </CardContent>
            </>
          )}

          {step === 'complete' && (
            <>
              <CardHeader className="text-center">
                <div className="mx-auto w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mb-4">
                  <Sparkles className="h-8 w-8 text-success" />
                </div>
                <CardTitle>You're all set!</CardTitle>
                <CardDescription>
                  Your personalized learning path is ready. Let's start your journey to becoming interview-ready.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-muted rounded-lg p-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Target Role</span>
                    <span className="font-medium">
                      {TARGET_ROLES.find(r => r.value === selectedRole)?.label}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Skill Level</span>
                    <span className="font-medium">
                      {SKILL_LEVELS.find(l => l.value === selectedSkill)?.label}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Timeline</span>
                    <span className="font-medium">
                      {TIMELINES.find(t => t.value === selectedTimeline)?.label}
                    </span>
                  </div>
                </div>
              </CardContent>
            </>
          )}

          {/* Navigation */}
          <div className="flex justify-between p-6 pt-0">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={step === 'role'}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            {step === 'complete' ? (
              <Button onClick={handleComplete}>
                Get Started
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            ) : (
              <Button onClick={handleNext} disabled={!canProceed()}>
                Continue
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
