import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  Play, 
  TrendingUp, 
  Trophy, 
  User, 
  Target,
  Clock,
  Award,
  BarChart3,
  Home,
  Settings
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface DashboardProps {
  user: any;
  onNavigate: (screen: string) => void;
  onLogout: () => void;
}

export default function Dashboard({ user, onNavigate, onLogout }: DashboardProps) {
  const fitnessTests = [
    { id: 1, name: 'Vertical Jump', icon: Target, description: 'Measure your explosive power', duration: '5 min' },
    { id: 2, name: 'Shuttle Run', icon: Clock, description: 'Test your agility and speed', duration: '10 min' },
    { id: 3, name: 'Sit-ups', icon: Award, description: 'Core strength assessment', duration: '3 min' },
    { id: 4, name: 'Endurance Run', icon: TrendingUp, description: '1.6km stamina test', duration: '15 min' },
  ];

  const recentStats = {
    testsCompleted: user?.totalTests || 0,
    bestScore: user?.bestScore || 0,
    currentRank: 1247,
    badges: user?.badges?.length || 0
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="w-10 h-10">
              <AvatarImage src={user?.avatar} />
              <AvatarFallback>{user?.fullName?.charAt(0) || 'U'}</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm text-gray-600">Hello,</p>
              <p className="font-semibold">{user?.fullName || 'Rahul'} 👋</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={() => onNavigate('profile')}>
            <Settings className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white border-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm">Tests Completed</p>
                  <p className="text-2xl font-bold">{recentStats.testsCompleted}</p>
                </div>
                <BarChart3 className="w-8 h-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm">Current Rank</p>
                  <p className="text-2xl font-bold">#{recentStats.currentRank}</p>
                </div>
                <Trophy className="w-8 h-8 text-green-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Start Fitness Test - Main CTA */}
        <Card className="border-2 border-primary bg-gradient-to-r from-primary/5 to-primary/10">
          <CardContent className="p-6">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-primary rounded-full flex items-center justify-center">
                <Play className="w-8 h-8 text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Start Fitness Test</h3>
                <p className="text-gray-600 text-sm">
                  Begin your standardized fitness assessment with AI-powered analysis
                </p>
              </div>
              <Button 
                onClick={() => onNavigate('fitness-test')}
                className="w-full py-3"
                size="lg"
              >
                Start Assessment
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Available Tests */}
        <div className="space-y-3">
          <h3 className="font-semibold text-gray-900">Available Tests</h3>
          <div className="grid gap-3">
            {fitnessTests.map((test) => {
              const IconComponent = test.icon;
              return (
                <Card key={test.id} className="border border-gray-200 hover:border-primary/50 transition-colors">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <IconComponent className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium">{test.name}</h4>
                        <p className="text-sm text-gray-600">{test.description}</p>
                      </div>
                      <div className="text-right">
                        <Badge variant="secondary" className="text-xs">
                          {test.duration}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
        <div className="flex items-center justify-around">
          <Button 
            variant="ghost" 
            size="sm" 
            className="flex flex-col items-center gap-1 h-auto py-2"
            onClick={() => onNavigate('dashboard')}
          >
            <Home className="w-5 h-5 text-primary" />
            <span className="text-xs text-primary">Home</span>
          </Button>
          
          <Button 
            variant="ghost" 
            size="sm" 
            className="flex flex-col items-center gap-1 h-auto py-2"
            onClick={() => onNavigate('progress')}
          >
            <BarChart3 className="w-5 h-5 text-gray-500" />
            <span className="text-xs text-gray-500">Stats</span>
          </Button>
          
          <Button 
            variant="ghost" 
            size="sm" 
            className="flex flex-col items-center gap-1 h-auto py-2"
            onClick={() => onNavigate('leaderboard')}
          >
            <Trophy className="w-5 h-5 text-gray-500" />
            <span className="text-xs text-gray-500">Leaderboard</span>
          </Button>
          
          <Button 
            variant="ghost" 
            size="sm" 
            className="flex flex-col items-center gap-1 h-auto py-2"
            onClick={() => onNavigate('profile')}
          >
            <User className="w-5 h-5 text-gray-500" />
            <span className="text-xs text-gray-500">Profile</span>
          </Button>
        </div>
      </div>
    </div>
  );
}