import React, { useState, useEffect } from 'react';
import SplashScreen from './components/SplashScreen';
import LoginScreen from './components/LoginScreen';
import Dashboard from './components/Dashboard';
import FitnessTest from './components/FitnessTest';
import ProgressScreen from './components/ProgressScreen';
import LeaderboardScreen from './components/LeaderboardScreen';
import ProfileScreen from './components/ProfileScreen';

type Screen = 'splash' | 'login' | 'signup' | 'dashboard' | 'fitness-test' | 'progress' | 'leaderboard' | 'profile';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // Check if user is already logged in (simulate persistence)
    const savedUser = localStorage.getItem('talenttrack_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
      setCurrentScreen('dashboard');
    }
  }, []);

  const handleLogin = (userData: any) => {
    setUser(userData);
    setIsAuthenticated(true);
    localStorage.setItem('talenttrack_user', JSON.stringify(userData));
    setCurrentScreen('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('talenttrack_user');
    setCurrentScreen('login');
  };

  const navigateToScreen = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen onGetStarted={() => navigateToScreen('login')} />;
      case 'login':
        return (
          <LoginScreen 
            onLogin={handleLogin} 
            onSignUp={() => navigateToScreen('signup')}
            onBack={() => navigateToScreen('splash')}
          />
        );
      case 'signup':
        return (
          <LoginScreen 
            isSignUp={true}
            onLogin={handleLogin} 
            onSignUp={() => navigateToScreen('login')}
            onBack={() => navigateToScreen('login')}
          />
        );
      case 'dashboard':
        return (
          <Dashboard 
            user={user}
            onNavigate={navigateToScreen}
            onLogout={handleLogout}
          />
        );
      case 'fitness-test':
        return (
          <FitnessTest
            user={user}
            onBack={() => navigateToScreen('dashboard')}
            onNavigate={navigateToScreen}
          />
        );
      case 'progress':
        return (
          <ProgressScreen
            user={user}
            onBack={() => navigateToScreen('dashboard')}
            onNavigate={navigateToScreen}
          />
        );
      case 'leaderboard':
        return (
          <LeaderboardScreen
            user={user}
            onBack={() => navigateToScreen('dashboard')}
            onNavigate={navigateToScreen}
          />
        );
      case 'profile':
        return (
          <ProfileScreen
            user={user}
            onBack={() => navigateToScreen('dashboard')}
            onNavigate={navigateToScreen}
            onLogout={handleLogout}
          />
        );
      default:
        return <SplashScreen onGetStarted={() => navigateToScreen('login')} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {renderScreen()}
    </div>
  );
}