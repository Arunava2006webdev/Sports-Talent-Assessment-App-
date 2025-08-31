import React from 'react';
import { Button } from './ui/button';
import { Trophy, Target, Users, Zap } from 'lucide-react';

interface SplashScreenProps {
  onGetStarted: () => void;
}

export default function SplashScreen({ onGetStarted }: SplashScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full space-y-8 text-center">
        {/* Logo Section */}
        <div className="space-y-4">
          <div className="w-24 h-24 mx-auto bg-primary rounded-2xl flex items-center justify-center shadow-lg">
            <Trophy className="w-12 h-12 text-primary-foreground" />
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-gray-900">TalentTrack</h1>
            <p className="text-gray-600">Democratizing Sports Talent Assessment</p>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-2 gap-4 py-6">
          <div className="bg-white rounded-xl p-4 shadow-sm border">
            <Target className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <p className="text-sm text-gray-700">AI-Powered Assessment</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border">
            <Zap className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <p className="text-sm text-gray-700">Real-time Analysis</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border">
            <Users className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <p className="text-sm text-gray-700">Community Leaderboards</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border">
            <Trophy className="w-8 h-8 text-amber-600 mx-auto mb-2" />
            <p className="text-sm text-gray-700">Performance Tracking</p>
          </div>
        </div>

        {/* Description */}
        <div className="space-y-3">
          <p className="text-gray-600 text-sm leading-relaxed">
            Record your fitness assessments, get AI-powered analysis, and showcase your talent to Sports Authority of India.
          </p>
        </div>

        {/* CTA Button */}
        <div className="pt-4">
          <Button 
            onClick={onGetStarted}
            className="w-full py-3 text-lg bg-primary hover:bg-primary/90"
            size="lg"
          >
            Get Started
          </Button>
        </div>

        {/* Footer */}
        <div className="pt-6">
          <p className="text-xs text-gray-500">
            Powered by Sports Authority of India
          </p>
        </div>
      </div>
    </div>
  );
}