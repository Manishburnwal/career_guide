import { AppLayout } from '@/components/layout';
import { generateUUID } from '@/lib/utils';
import { useApp } from '@/contexts/AppContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { TARGET_ROLES, SKILL_LEVELS, TIMELINES } from '@/lib/constants';
import { UserProfile } from '@/types';
import { Settings, Save, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export default function Goals() {
  const { profile, setProfile } = useApp();
  const { toast } = useToast();
  
  const [targetRole, setTargetRole] = useState(profile?.targetRole || '');
  const [skillLevel, setSkillLevel] = useState(profile?.skillLevel || '');
  const [targetTimeline, setTargetTimeline] = useState<string>(profile?.targetTimeline?.toString() || '');

  const handleSave = () => {
    if (!targetRole || !skillLevel || !targetTimeline) {
      toast({
        title: 'Missing fields',
        description: 'Please fill in all fields',
        variant: 'destructive',
      });
      return;
    }

    const updatedProfile: UserProfile = {
      id: profile?.id || generateUUID(),
      targetRole: targetRole as UserProfile['targetRole'],
      skillLevel: skillLevel as UserProfile['skillLevel'],
      targetTimeline: parseInt(targetTimeline) as UserProfile['targetTimeline'],
      createdAt: profile?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setProfile(updatedProfile);
    toast({
      title: 'Goals updated',
      description: 'Your career goals have been saved successfully.',
    });
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in max-w-2xl">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Goal Setup</h2>
          <p className="text-muted-foreground">
            Update your career goals and learning preferences
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Settings className="h-5 w-5 text-primary" />
              Career Goals
            </CardTitle>
            <CardDescription>
              Your goals help us personalize recommendations and daily plans
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Target Role</Label>
              <Select value={targetRole} onValueChange={setTargetRole}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your target role" />
                </SelectTrigger>
                <SelectContent>
                  {TARGET_ROLES.map((role) => (
                    <SelectItem key={role.value} value={role.value}>
                      {role.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Current Skill Level</Label>
              <Select value={skillLevel} onValueChange={setSkillLevel}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your skill level" />
                </SelectTrigger>
                <SelectContent>
                  {SKILL_LEVELS.map((level) => (
                    <SelectItem key={level.value} value={level.value}>
                      <div>
                        <span className="font-medium">{level.label}</span>
                        <span className="text-muted-foreground ml-2">- {level.description}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Target Timeline</Label>
              <Select value={targetTimeline} onValueChange={setTargetTimeline}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your timeline" />
                </SelectTrigger>
                <SelectContent>
                  {TIMELINES.map((timeline) => (
                    <SelectItem key={timeline.value} value={timeline.value.toString()}>
                      <div>
                        <span className="font-medium">{timeline.label}</span>
                        <span className="text-muted-foreground ml-2">- {timeline.description}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button onClick={handleSave} className="w-full">
              <Save className="h-4 w-4 mr-2" />
              Save Goals
            </Button>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
