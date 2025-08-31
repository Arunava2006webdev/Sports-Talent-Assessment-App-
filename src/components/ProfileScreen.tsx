import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { 
  ArrowLeft, 
  Settings, 
  User,
  Bell,
  Shield,
  HelpCircle,
  LogOut,
  Camera,
  Edit,
  Trophy,
  Target,
  Calendar,
  MapPin,
  Phone,
  Mail
} from 'lucide-react';

interface ProfileScreenProps {
  user: any;
  onBack: () => void;
  onNavigate: (screen: string) => void;
  onLogout: () => void;
}

export default function ProfileScreen({ user, onBack, onNavigate, onLogout }: ProfileScreenProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [notifications, setNotifications] = useState({
    testReminders: true,
    leaderboardUpdates: true,
    achievements: true,
    weekly: false
  });

  const [editForm, setEditForm] = useState({
    fullName: user?.fullName || 'Rahul Sharma',
    email: user?.email || 'rahul.sharma@email.com',
    phone: user?.phone || '+91 98765 43210',
    location: 'Mumbai, Maharashtra',
    age: '24',
    height: '175',
    weight: '70'
  });

  const userStats = {
    totalTests: 12,
    currentStreak: 5,
    bestRank: 847,
    joinDate: 'January 2024',
    badges: 4
  };

  const recentBadges = [
    { id: 1, name: 'First Step', icon: Target, color: 'bg-blue-500' },
    { id: 2, name: 'Consistency', icon: Calendar, color: 'bg-green-500' },
    { id: 3, name: 'Personal Best', icon: Trophy, color: 'bg-yellow-500' },
    { id: 4, name: 'Top Performer', icon: Trophy, color: 'bg-purple-500' },
  ];

  const handleSaveProfile = () => {
    // Simulate saving profile
    setIsEditing(false);
    // In a real app, this would make an API call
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
          <h2 className="font-semibold">Profile</h2>
          <Button variant="ghost" size="sm" onClick={() => setIsEditing(!isEditing)}>
            <Edit className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Profile Header */}
        <Card>
          <CardContent className="p-6">
            <div className="text-center space-y-4">
              <div className="relative">
                <Avatar className="w-24 h-24 mx-auto border-4 border-white shadow-lg">
                  <AvatarImage src={user?.avatar} />
                  <AvatarFallback className="text-2xl">{user?.fullName?.charAt(0) || 'R'}</AvatarFallback>
                </Avatar>
                <Button 
                  size="sm" 
                  className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full p-0"
                  disabled={!isEditing}
                >
                  <Camera className="w-4 h-4" />
                </Button>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold">{editForm.fullName}</h3>
                <p className="text-gray-600 flex items-center justify-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {editForm.location}
                </p>
                <Badge variant="secondary" className="mt-2">
                  Beginner Level
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <Card>
            <CardContent className="p-4 text-center">
              <Trophy className="w-8 h-8 text-amber-500 mx-auto mb-2" />
              <p className="text-2xl font-bold">{userStats.totalTests}</p>
              <p className="text-sm text-gray-600">Tests Completed</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <Calendar className="w-8 h-8 text-green-500 mx-auto mb-2" />
              <p className="text-2xl font-bold">{userStats.currentStreak}</p>
              <p className="text-sm text-gray-600">Day Streak</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <Target className="w-8 h-8 text-blue-500 mx-auto mb-2" />
              <p className="text-2xl font-bold">#{userStats.bestRank}</p>
              <p className="text-sm text-gray-600">Best Rank</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <Trophy className="w-8 h-8 text-purple-500 mx-auto mb-2" />
              <p className="text-2xl font-bold">{userStats.badges}</p>
              <p className="text-sm text-gray-600">Badges Earned</p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Badges */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="w-5 h-5" />
              Recent Badges
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3 overflow-x-auto">
              {recentBadges.map((badge) => {
                const IconComponent = badge.icon;
                return (
                  <div key={badge.id} className="flex flex-col items-center min-w-[80px]">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white ${badge.color}`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <p className="text-xs text-center mt-2">{badge.name}</p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Profile Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5" />
              Personal Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {isEditing ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input
                      id="fullName"
                      value={editForm.fullName}
                      onChange={(e) => setEditForm({...editForm, fullName: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="age">Age</Label>
                    <Input
                      id="age"
                      value={editForm.age}
                      onChange={(e) => setEditForm({...editForm, age: e.target.value})}
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={editForm.email}
                    onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={editForm.phone}
                    onChange={(e) => setEditForm({...editForm, phone: e.target.value})}
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label htmlFor="height">Height (cm)</Label>
                    <Input
                      id="height"
                      value={editForm.height}
                      onChange={(e) => setEditForm({...editForm, height: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="weight">Weight (kg)</Label>
                    <Input
                      id="weight"
                      value={editForm.weight}
                      onChange={(e) => setEditForm({...editForm, weight: e.target.value})}
                    />
                  </div>
                </div>
                
                <div className="flex gap-3 pt-4">
                  <Button onClick={handleSaveProfile} className="flex-1">
                    Save Changes
                  </Button>
                  <Button variant="outline" onClick={() => setIsEditing(false)} className="flex-1">
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-gray-500" />
                    <span className="text-sm">Email</span>
                  </div>
                  <span className="text-sm font-medium">{editForm.email}</span>
                </div>
                
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-gray-500" />
                    <span className="text-sm">Phone</span>
                  </div>
                  <span className="text-sm font-medium">{editForm.phone}</span>
                </div>
                
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-4 h-4 text-gray-500" />
                    <span className="text-sm">Joined</span>
                  </div>
                  <span className="text-sm font-medium">{userStats.joinDate}</span>
                </div>
                
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-3">
                    <User className="w-4 h-4 text-gray-500" />
                    <span className="text-sm">Age</span>
                  </div>
                  <span className="text-sm font-medium">{editForm.age} years</span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Test Reminders</p>
                <p className="text-sm text-gray-600">Get reminded to complete your fitness tests</p>
              </div>
              <Switch 
                checked={notifications.testReminders}
                onCheckedChange={(checked) => setNotifications({...notifications, testReminders: checked})}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Leaderboard Updates</p>
                <p className="text-sm text-gray-600">Notifications about ranking changes</p>
              </div>
              <Switch 
                checked={notifications.leaderboardUpdates}
                onCheckedChange={(checked) => setNotifications({...notifications, leaderboardUpdates: checked})}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Achievements</p>
                <p className="text-sm text-gray-600">New badge and milestone notifications</p>
              </div>
              <Switch 
                checked={notifications.achievements}
                onCheckedChange={(checked) => setNotifications({...notifications, achievements: checked})}
              />
            </div>
          </CardContent>
        </Card>

        {/* Settings & Support */}
        <div className="space-y-3">
          <Card className="cursor-pointer hover:bg-gray-50 transition-colors">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-gray-600" />
                <div>
                  <p className="font-medium">Privacy & Security</p>
                  <p className="text-sm text-gray-600">Manage your data and security settings</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="cursor-pointer hover:bg-gray-50 transition-colors">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <HelpCircle className="w-5 h-5 text-gray-600" />
                <div>
                  <p className="font-medium">Help & Support</p>
                  <p className="text-sm text-gray-600">Get help and contact support</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Logout Button */}
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-4">
            <Button 
              variant="destructive" 
              className="w-full"
              onClick={onLogout}
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}