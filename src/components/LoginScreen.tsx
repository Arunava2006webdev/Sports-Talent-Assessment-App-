import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { ArrowLeft, Trophy, Eye, EyeOff } from 'lucide-react';

interface LoginScreenProps {
  isSignUp?: boolean;
  onLogin: (userData: any) => void;
  onSignUp: () => void;
  onBack: () => void;
}

export default function LoginScreen({ isSignUp = false, onLogin, onSignUp, onBack }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const userData = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        fullName: isSignUp ? fullName : 'Rahul Sharma',
        phone: isSignUp ? phone : '+91 98765 43210',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
        joinDate: new Date().toISOString(),
        level: 'Beginner',
        badges: [],
        totalTests: 0,
        bestScore: 0
      };
      onLogin(userData);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <Button variant="ghost" size="sm" onClick={onBack}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <div className="flex items-center gap-2">
          <Trophy className="w-6 h-6 text-primary" />
          <span className="font-semibold">TalentTrack</span>
        </div>
        <div className="w-16" /> {/* Spacer */}
      </div>

      {/* Welcome Message */}
      <div className="px-6 py-4">
        <h1 className="text-2xl font-bold text-center mb-2">
          {isSignUp ? 'Create Account' : 'Welcome Back 👋'}
        </h1>
        <p className="text-gray-600 text-center">
          {isSignUp 
            ? 'Join TalentTrack and start your fitness journey'
            : 'Sign in to continue your fitness assessment journey'
          }
        </p>
      </div>

      {/* Form */}
      <div className="flex-1 px-6">
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="text-center">
              {isSignUp ? 'Sign Up' : 'Sign In'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {isSignUp && (
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input
                    id="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required={isSignUp}
                    className="bg-input-background border-0"
                  />
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="email">Email / Phone</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email or phone"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-input-background border-0"
                />
              </div>

              {isSignUp && (
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required={isSignUp}
                    className="bg-input-background border-0"
                  />
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="bg-input-background border-0 pr-10"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full py-3" 
                disabled={isLoading}
                size="lg"
              >
                {isLoading ? 'Please wait...' : isSignUp ? 'Create Account' : 'Sign In'}
              </Button>

              <div className="text-center pt-4">
                <button
                  type="button"
                  onClick={onSignUp}
                  className="text-sm text-primary hover:underline"
                >
                  {isSignUp 
                    ? 'Already have an account? Sign In'
                    : "Don't have an account? Sign Up"
                  }
                </button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Demo Credentials */}
      {!isSignUp && (
        <div className="px-6 py-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="text-xs text-blue-800 text-center">
              <strong>Demo:</strong> Use any email and password to login
            </p>
          </div>
        </div>
      )}

      <div className="p-6">
        <p className="text-xs text-gray-500 text-center">
          By continuing, you agree to TalentTrack's Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
}