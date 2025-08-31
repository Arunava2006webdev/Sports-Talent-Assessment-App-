import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  ArrowLeft, 
  TrendingUp, 
  Trophy, 
  Target,
  Clock,
  Award,
  BarChart3,
  Calendar,
  Medal,
  Star
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface ProgressScreenProps {
  user: any;
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

export default function ProgressScreen({ user, onBack, onNavigate }: ProgressScreenProps) {
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  // Mock data for charts
  const progressData = [
    { date: 'Week 1', verticalJump: 45, sitUps: 28, shuttleRun: 12.5 },
    { date: 'Week 2', verticalJump: 47, sitUps: 32, shuttleRun: 11.8 },
    { date: 'Week 3', verticalJump: 48, sitUps: 35, shuttleRun: 11.2 },
    { date: 'Week 4', verticalJump: 52, sitUps: 38, shuttleRun: 10.9 },
  ];

  const testHistory = [
    { 
      id: 1, 
      test: 'Vertical Jump', 
      score: 88, 
      date: '2024-01-15', 
      improvement: '+5%',
      badge: 'Personal Best'
    },
    { 
      id: 2, 
      test: 'Sit-ups', 
      score: 75, 
      date: '2024-01-14', 
      improvement: '+12%',
      badge: null
    },
    { 
      id: 3, 
      test: 'Shuttle Run', 
      score: 82, 
      date: '2024-01-12', 
      improvement: '+8%',
      badge: 'Speed Demon'
    },
    { 
      id: 4, 
      test: 'Vertical Jump', 
      score: 81, 
      date: '2024-01-10', 
      improvement: '+3%',
      badge: null
    },
  ];

  const achievements = [
    { id: 1, title: 'First Assessment', description: 'Completed your first fitness test', icon: Target, earned: true, date: '2024-01-10' },
    { id: 2, title: 'Consistency Champion', description: '5 tests completed this month', icon: Calendar, earned: true, date: '2024-01-15' },
    { id: 3, title: 'Personal Best', description: 'Set a new record in Vertical Jump', icon: Trophy, earned: true, date: '2024-01-15' },
    { id: 4, title: 'Speed Demon', description: 'Top 10% in Shuttle Run', icon: Clock, earned: true, date: '2024-01-12' },
    { id: 5, title: 'Endurance Hero', description: 'Complete endurance test under target time', icon: Award, earned: false, date: null },
    { id: 6, title: 'Perfect Form', description: '95% form accuracy across all tests', icon: Star, earned: false, date: null },
  ];

  const stats = {
    totalTests: 12,
    thisMonth: 5,
    personalBests: 3,
    averageScore: 78,
    rank: 1247,
    improvement: '+15%'
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-4">
        <div className="flex items-center justify-between">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <h2 className="font-semibold">My Progress</h2>
          <div className="w-16" />
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white border-0">
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold">{stats.totalTests}</p>
                <p className="text-blue-100 text-sm">Total Tests</p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0">
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold">{stats.averageScore}</p>
                <p className="text-green-100 text-sm">Avg Score</p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white border-0">
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold">#{stats.rank}</p>
                <p className="text-purple-100 text-sm">Current Rank</p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-r from-amber-500 to-amber-600 text-white border-0">
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold">{stats.improvement}</p>
                <p className="text-amber-100 text-sm">This Month</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs for different views */}
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
            <TabsTrigger value="achievements">Badges</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Performance Trend
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={progressData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Line type="monotone" dataKey="verticalJump" stroke="#3b82f6" strokeWidth={2} />
                      <Line type="monotone" dataKey="sitUps" stroke="#10b981" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex justify-center gap-4 mt-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-sm">Vertical Jump</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Sit-ups</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Test Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Target className="w-5 h-5 text-blue-500" />
                      <span className="font-medium">Vertical Jump</span>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">85</p>
                      <p className="text-sm text-green-600">+8%</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Award className="w-5 h-5 text-green-500" />
                      <span className="font-medium">Sit-ups</span>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">78</p>
                      <p className="text-sm text-green-600">+12%</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-purple-500" />
                      <span className="font-medium">Shuttle Run</span>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">82</p>
                      <p className="text-sm text-green-600">+5%</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <BarChart3 className="w-5 h-5 text-amber-500" />
                      <span className="font-medium">Endurance Run</span>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-400">-</p>
                      <p className="text-sm text-gray-400">Not tested</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Recent Tests</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {testHistory.map((test) => (
                  <div key={test.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-medium">{test.test}</p>
                        {test.badge && (
                          <Badge variant="secondary" className="text-xs">
                            {test.badge}
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-600">{test.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold">{test.score}</p>
                      <p className="text-sm text-green-600">{test.improvement}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Achievements Tab */}
          <TabsContent value="achievements" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Achievement Badges</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {achievements.map((achievement) => {
                  const IconComponent = achievement.icon;
                  return (
                    <div 
                      key={achievement.id} 
                      className={`flex items-center gap-3 p-3 rounded-lg border ${
                        achievement.earned 
                          ? 'bg-green-50 border-green-200' 
                          : 'bg-gray-50 border-gray-200'
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        achievement.earned 
                          ? 'bg-green-500 text-white' 
                          : 'bg-gray-300 text-gray-500'
                      }`}>
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <p className={`font-medium ${achievement.earned ? 'text-gray-900' : 'text-gray-500'}`}>
                          {achievement.title}
                        </p>
                        <p className={`text-sm ${achievement.earned ? 'text-gray-600' : 'text-gray-400'}`}>
                          {achievement.description}
                        </p>
                        {achievement.earned && achievement.date && (
                          <p className="text-xs text-green-600 mt-1">
                            Earned on {achievement.date}
                          </p>
                        )}
                      </div>
                      {achievement.earned && (
                        <div className="text-green-500">
                          <Medal className="w-5 h-5" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* CTA to take more tests */}
        <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
          <CardContent className="p-4 text-center">
            <h3 className="font-semibold mb-2">Keep Improving!</h3>
            <p className="text-sm text-gray-600 mb-4">
              Take more tests to unlock achievements and climb the leaderboard
            </p>
            <Button onClick={() => onNavigate('fitness-test')}>
              Take Another Test
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}