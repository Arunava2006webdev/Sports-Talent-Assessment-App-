import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  ArrowLeft, 
  Trophy, 
  Medal,
  Crown,
  TrendingUp,
  Filter,
  MapPin,
  Users
} from 'lucide-react';

interface LeaderboardScreenProps {
  user: any;
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

export default function LeaderboardScreen({ user, onBack, onNavigate }: LeaderboardScreenProps) {
  const [selectedCategory, setSelectedCategory] = useState('overall');

  // Mock leaderboard data
  const leaderboardData = [
    {
      rank: 1,
      name: 'Arjun Patel',
      location: 'Mumbai, MH',
      score: 94,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      badge: 'Champion',
      improvement: '+3%',
      tests: 25
    },
    {
      rank: 2,
      name: 'Priya Sharma',
      location: 'Delhi, DL',
      score: 91,
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b522?w=150',
      badge: 'Rising Star',
      improvement: '+8%',
      tests: 18
    },
    {
      rank: 3,
      name: 'Vikram Singh',
      location: 'Bangalore, KA',
      score: 89,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
      badge: 'Consistent',
      improvement: '+2%',
      tests: 22
    },
    {
      rank: 4,
      name: 'Sneha Reddy',
      location: 'Hyderabad, TG',
      score: 87,
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
      badge: 'Speedster',
      improvement: '+5%',
      tests: 16
    },
    {
      rank: 5,
      name: 'Rohit Kumar',
      location: 'Chennai, TN',
      score: 85,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
      badge: 'Power House',
      improvement: '+4%',
      tests: 20
    }
  ];

  // Current user position (mock data)
  const userPosition = {
    rank: 1247,
    score: 78,
    improvement: '+15%',
    nextRank: 1186,
    pointsToNext: 6
  };

  const categories = [
    { id: 'overall', name: 'Overall', icon: Trophy },
    { id: 'vertical-jump', name: 'Vertical Jump', icon: TrendingUp },
    { id: 'sit-ups', name: 'Sit-ups', icon: Medal },
    { id: 'shuttle-run', name: 'Shuttle Run', icon: Crown }
  ];

  const stats = {
    totalParticipants: 45672,
    thisMonth: 8934,
    myRegion: 2847,
    topPercentage: '72%'
  };

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="w-5 h-5 text-yellow-500" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-gray-400" />;
    if (rank === 3) return <Medal className="w-5 h-5 text-amber-600" />;
    return <span className="text-lg font-bold text-gray-600">#{rank}</span>;
  };

  const getRankBadgeColor = (rank: number) => {
    if (rank === 1) return 'bg-gradient-to-r from-yellow-400 to-yellow-600';
    if (rank === 2) return 'bg-gradient-to-r from-gray-300 to-gray-500';
    if (rank === 3) return 'bg-gradient-to-r from-amber-400 to-amber-600';
    return 'bg-gradient-to-r from-blue-500 to-blue-600';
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
          <h2 className="font-semibold">Leaderboard</h2>
          <Button variant="ghost" size="sm">
            <Filter className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-primary">{stats.totalParticipants.toLocaleString()}</p>
              <p className="text-sm text-gray-600">Total Athletes</p>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-r from-green-500/10 to-green-500/5 border-green-500/20">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-green-600">{stats.topPercentage}</p>
              <p className="text-sm text-gray-600">Top Percentile</p>
            </CardContent>
          </Card>
        </div>

        {/* Your Position */}
        <Card className="border-2 border-primary/20 bg-gradient-to-r from-primary/5 to-transparent">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-primary" />
              Your Position
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={user?.avatar} />
                  <AvatarFallback>{user?.fullName?.charAt(0) || 'U'}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">{user?.fullName || 'You'}</p>
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <MapPin className="w-3 h-3" />
                    Your Region
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-2xl font-bold">#{userPosition.rank}</span>
                </div>
                <p className="text-sm text-gray-600">Score: {userPosition.score}</p>
                <p className="text-sm text-green-600">{userPosition.improvement}</p>
              </div>
            </div>
            
            <div className="bg-white rounded-lg p-3 border">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Next rank: #{userPosition.nextRank}</span>
                <span className="text-primary font-semibold">+{userPosition.pointsToNext} points needed</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Category Tabs */}
        <Tabs defaultValue="overall" className="space-y-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="overall">Overall</TabsTrigger>
            <TabsTrigger value="regional">Regional</TabsTrigger>
          </TabsList>

          <TabsContent value="overall" className="space-y-4">
            {/* Top 3 Podium */}
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Top Performers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-end justify-center gap-2 mb-6">
                  {/* 2nd Place */}
                  <div className="text-center">
                    <Avatar className="w-16 h-16 mx-auto mb-2">
                      <AvatarImage src={leaderboardData[1].avatar} />
                      <AvatarFallback>{leaderboardData[1].name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="w-20 h-16 bg-gradient-to-t from-gray-300 to-gray-400 rounded-t-lg flex items-center justify-center">
                      <span className="text-white font-bold">2</span>
                    </div>
                    <p className="text-sm font-medium mt-2">{leaderboardData[1].name.split(' ')[0]}</p>
                    <p className="text-xs text-gray-600">{leaderboardData[1].score}</p>
                  </div>

                  {/* 1st Place */}
                  <div className="text-center">
                    <Crown className="w-6 h-6 text-yellow-500 mx-auto mb-1" />
                    <Avatar className="w-20 h-20 mx-auto mb-2 border-4 border-yellow-400">
                      <AvatarImage src={leaderboardData[0].avatar} />
                      <AvatarFallback>{leaderboardData[0].name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="w-20 h-20 bg-gradient-to-t from-yellow-400 to-yellow-500 rounded-t-lg flex items-center justify-center">
                      <span className="text-white font-bold text-lg">1</span>
                    </div>
                    <p className="text-sm font-medium mt-2">{leaderboardData[0].name.split(' ')[0]}</p>
                    <p className="text-xs text-gray-600">{leaderboardData[0].score}</p>
                  </div>

                  {/* 3rd Place */}
                  <div className="text-center">
                    <Avatar className="w-16 h-16 mx-auto mb-2">
                      <AvatarImage src={leaderboardData[2].avatar} />
                      <AvatarFallback>{leaderboardData[2].name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="w-20 h-12 bg-gradient-to-t from-amber-500 to-amber-600 rounded-t-lg flex items-center justify-center">
                      <span className="text-white font-bold">3</span>
                    </div>
                    <p className="text-sm font-medium mt-2">{leaderboardData[2].name.split(' ')[0]}</p>
                    <p className="text-xs text-gray-600">{leaderboardData[2].score}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Full Leaderboard */}
            <Card>
              <CardHeader>
                <CardTitle>Rankings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {leaderboardData.map((athlete) => (
                  <div key={athlete.rank} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-center w-8">
                      {getRankIcon(athlete.rank)}
                    </div>
                    
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={athlete.avatar} />
                      <AvatarFallback>{athlete.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-medium">{athlete.name}</p>
                        <Badge variant="outline" className="text-xs">
                          {athlete.badge}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {athlete.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {athlete.tests} tests
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <p className="text-xl font-bold">{athlete.score}</p>
                      <p className="text-sm text-green-600">{athlete.improvement}</p>
                    </div>
                  </div>
                ))}
                
                {/* Load more indicator */}
                <div className="text-center pt-4">
                  <Button variant="outline" size="sm">
                    View More Rankings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="regional" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Regional Rankings</CardTitle>
                <p className="text-sm text-gray-600">Top performers in your region</p>
              </CardHeader>
              <CardContent className="space-y-3">
                {leaderboardData.slice(0, 3).map((athlete) => (
                  <div key={athlete.rank} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-center w-8">
                      {getRankIcon(athlete.rank)}
                    </div>
                    
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={athlete.avatar} />
                      <AvatarFallback>{athlete.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-medium">{athlete.name}</p>
                        <Badge variant="outline" className="text-xs">
                          {athlete.badge}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600">{athlete.location}</p>
                    </div>
                    
                    <div className="text-right">
                      <p className="text-xl font-bold">{athlete.score}</p>
                      <p className="text-sm text-green-600">{athlete.improvement}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Challenge Section */}
        <Card className="bg-gradient-to-r from-green-500/10 to-green-500/5 border-green-500/20">
          <CardContent className="p-4 text-center">
            <Trophy className="w-12 h-12 text-green-600 mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Climb the Leaderboard!</h3>
            <p className="text-sm text-gray-600 mb-4">
              Take more fitness tests to improve your ranking and compete with athletes across India.
            </p>
            <Button onClick={() => onNavigate('fitness-test')} className="bg-green-600 hover:bg-green-700">
              Start Training
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}