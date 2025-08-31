import React, { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  ArrowLeft, 
  Camera, 
  Square, 
  Play, 
  CheckCircle, 
  AlertTriangle,
  Target,
  Clock,
  Award,
  TrendingUp,
  Zap,
  Eye
} from 'lucide-react';

interface FitnessTestProps {
  user: any;
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

interface TestType {
  id: string;
  name: string;
  icon: any;
  description: string;
  instructions: string[];
  duration: string;
  aiFeatures: string[];
}

export default function FitnessTest({ user, onBack, onNavigate }: FitnessTestProps) {
  const [selectedTest, setSelectedTest] = useState<TestType | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [testComplete, setTestComplete] = useState(false);
  const [testResults, setTestResults] = useState<any>(null);
  
  const recordingInterval = useRef<NodeJS.Timeout | null>(null);

  const fitnessTests: TestType[] = [
    {
      id: 'vertical-jump',
      name: 'Vertical Jump',
      icon: Target,
      description: 'Measure your explosive leg power',
      duration: '5 min',
      instructions: [
        'Stand facing the camera with feet shoulder-width apart',
        'Place hands on hips and jump as high as possible',
        'Land softly and maintain balance',
        'Perform 3 consecutive jumps'
      ],
      aiFeatures: ['Jump height detection', 'Form analysis', 'Landing stability check']
    },
    {
      id: 'shuttle-run',
      name: 'Shuttle Run',
      icon: Clock,
      description: 'Test your agility and speed',
      duration: '10 min',
      instructions: [
        'Set up 10-meter markers visible in camera',
        'Start behind the first line',
        'Sprint to the opposite line, touch it, and return',
        'Repeat for the specified number of runs'
      ],
      aiFeatures: ['Speed calculation', 'Direction changes', 'Timing accuracy']
    },
    {
      id: 'sit-ups',
      name: 'Sit-ups',
      icon: Award,
      description: 'Core strength assessment',
      duration: '3 min',
      instructions: [
        'Lie on your back with knees bent at 90°',
        'Place hands behind your head',
        'Perform sit-ups for 60 seconds',
        'Maintain proper form throughout'
      ],
      aiFeatures: ['Rep counting', 'Form validation', 'Range of motion check']
    },
    {
      id: 'endurance-run',
      name: 'Endurance Run',
      icon: TrendingUp,
      description: '1.6km stamina test',
      duration: '15 min',
      instructions: [
        'Set up a measured track or use GPS tracking',
        'Maintain steady pace throughout',
        'Complete 1.6km distance',
        'Record heart rate if possible'
      ],
      aiFeatures: ['Pace analysis', 'Consistency tracking', 'Effort estimation']
    }
  ];

  useEffect(() => {
    if (isRecording && recordingInterval.current === null) {
      recordingInterval.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } else if (!isRecording && recordingInterval.current) {
      clearInterval(recordingInterval.current);
      recordingInterval.current = null;
    }

    return () => {
      if (recordingInterval.current) {
        clearInterval(recordingInterval.current);
      }
    };
  }, [isRecording]);

  const startRecording = () => {
    setIsRecording(true);
    setRecordingTime(0);
    setTestComplete(false);
    setTestResults(null);
  };

  const stopRecording = () => {
    setIsRecording(false);
    setIsAnalyzing(true);
    setAnalysisProgress(0);

    // Simulate AI analysis
    const analysisInterval = setInterval(() => {
      setAnalysisProgress(prev => {
        if (prev >= 100) {
          clearInterval(analysisInterval);
          setIsAnalyzing(false);
          setTestComplete(true);
          generateTestResults();
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };

  const generateTestResults = () => {
    // Simulate AI-generated results
    const mockResults = {
      score: Math.floor(Math.random() * 40) + 60, // 60-100 score
      reps: selectedTest?.id === 'sit-ups' ? Math.floor(Math.random() * 20) + 25 : null,
      height: selectedTest?.id === 'vertical-jump' ? (Math.random() * 20 + 40).toFixed(1) : null,
      time: selectedTest?.id === 'shuttle-run' ? (Math.random() * 5 + 8).toFixed(2) : null,
      distance: selectedTest?.id === 'endurance-run' ? '1.6' : null,
      aiConfidence: Math.floor(Math.random() * 15) + 85,
      formAnalysis: 'Excellent',
      recommendations: [
        'Great form maintained throughout',
        'Consider improving explosive power',
        'Focus on breathing technique'
      ]
    };
    setTestResults(mockResults);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (selectedTest) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-4 py-4">
          <div className="flex items-center justify-between">
            <Button variant="ghost" size="sm" onClick={() => setSelectedTest(null)}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <h2 className="font-semibold">{selectedTest.name}</h2>
            <div className="w-16" />
          </div>
        </div>

        <div className="p-4 space-y-6">
          {/* Test Instructions */}
          {!isRecording && !isAnalyzing && !testComplete && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <selectedTest.icon className="w-5 h-5" />
                  Instructions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-600">{selectedTest.description}</p>
                <ul className="space-y-2">
                  {selectedTest.instructions.map((instruction, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="w-5 h-5 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-semibold mt-0.5">
                        {index + 1}
                      </span>
                      <span className="text-sm">{instruction}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <h4 className="font-medium text-blue-900 mb-2 flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    AI Features
                  </h4>
                  <ul className="text-sm text-blue-800 space-y-1">
                    {selectedTest.aiFeatures.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <Eye className="w-3 h-3" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <Button onClick={startRecording} className="w-full py-3" size="lg">
                  <Camera className="w-5 h-5 mr-2" />
                  Start Recording
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Recording Interface */}
          {isRecording && (
            <Card className="border-red-200 bg-red-50">
              <CardContent className="p-6 text-center space-y-6">
                <div className="w-20 h-20 mx-auto bg-red-500 rounded-full flex items-center justify-center animate-pulse">
                  <Camera className="w-10 h-10 text-white" />
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-red-800 mb-2">Recording...</h3>
                  <p className="text-2xl font-bold text-red-600">{formatTime(recordingTime)}</p>
                  <p className="text-sm text-red-700 mt-2">AI is analyzing your performance in real-time</p>
                </div>

                <div className="bg-white rounded-lg p-3 border border-red-200">
                  <div className="flex items-center justify-center gap-2 text-sm text-red-700">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                    AI Detection Active
                  </div>
                </div>

                <Button 
                  onClick={stopRecording} 
                  variant="destructive" 
                  className="w-full py-3" 
                  size="lg"
                >
                  <Square className="w-5 h-5 mr-2" />
                  Stop Recording
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Analysis Progress */}
          {isAnalyzing && (
            <Card className="border-blue-200 bg-blue-50">
              <CardContent className="p-6 text-center space-y-6">
                <div className="w-20 h-20 mx-auto bg-blue-500 rounded-full flex items-center justify-center">
                  <Zap className="w-10 h-10 text-white animate-spin" />
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-blue-800 mb-2">Analyzing Performance</h3>
                  <p className="text-sm text-blue-700 mb-4">AI is processing your video...</p>
                  <Progress value={analysisProgress} className="w-full" />
                  <p className="text-sm text-blue-600 mt-2">{analysisProgress}% Complete</p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-center gap-2 text-sm text-blue-700">
                    <CheckCircle className="w-4 h-4" />
                    Video quality verified
                  </div>
                  {analysisProgress > 30 && (
                    <div className="flex items-center justify-center gap-2 text-sm text-blue-700">
                      <CheckCircle className="w-4 h-4" />
                      Movement patterns detected
                    </div>
                  )}
                  {analysisProgress > 60 && (
                    <div className="flex items-center justify-center gap-2 text-sm text-blue-700">
                      <CheckCircle className="w-4 h-4" />
                      Performance metrics calculated
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Test Results */}
          {testComplete && testResults && (
            <div className="space-y-4">
              <Card className="border-green-200 bg-green-50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-green-800">
                    <CheckCircle className="w-5 h-5" />
                    Test Complete!
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto bg-green-500 rounded-full flex items-center justify-center mb-3">
                      <span className="text-2xl font-bold text-white">{testResults.score}</span>
                    </div>
                    <p className="text-green-800 font-semibold">Overall Score</p>
                    <p className="text-sm text-green-700">AI Confidence: {testResults.aiConfidence}%</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {testResults.reps && (
                      <div className="bg-white rounded-lg p-3 text-center border border-green-200">
                        <p className="text-2xl font-bold text-gray-900">{testResults.reps}</p>
                        <p className="text-xs text-gray-600">Repetitions</p>
                      </div>
                    )}
                    {testResults.height && (
                      <div className="bg-white rounded-lg p-3 text-center border border-green-200">
                        <p className="text-2xl font-bold text-gray-900">{testResults.height}cm</p>
                        <p className="text-xs text-gray-600">Jump Height</p>
                      </div>
                    )}
                    {testResults.time && (
                      <div className="bg-white rounded-lg p-3 text-center border border-green-200">
                        <p className="text-2xl font-bold text-gray-900">{testResults.time}s</p>
                        <p className="text-xs text-gray-600">Time</p>
                      </div>
                    )}
                    {testResults.distance && (
                      <div className="bg-white rounded-lg p-3 text-center border border-green-200">
                        <p className="text-2xl font-bold text-gray-900">{testResults.distance}km</p>
                        <p className="text-xs text-gray-600">Distance</p>
                      </div>
                    )}
                  </div>

                  <div className="bg-white rounded-lg p-3 border border-green-200">
                    <h4 className="font-medium mb-2">AI Analysis</h4>
                    <p className="text-sm text-gray-600 mb-2">Form Quality: {testResults.formAnalysis}</p>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {testResults.recommendations.map((rec: string, index: number) => (
                        <li key={index} className="flex items-start gap-2">
                          <CheckCircle className="w-3 h-3 text-green-500 mt-1 flex-shrink-0" />
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <Button 
                      onClick={() => {
                        setSelectedTest(null);
                        setTestComplete(false);
                        setTestResults(null);
                      }}
                      variant="outline"
                    >
                      Try Again
                    </Button>
                    <Button onClick={() => onNavigate('progress')}>
                      View Progress
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-4">
        <div className="flex items-center justify-between">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <h2 className="font-semibold">Fitness Assessment</h2>
          <div className="w-16" />
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Header Info */}
        <Card className="bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <Target className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-semibold">Standardized Assessment</h3>
                <p className="text-sm text-gray-600">Choose a test to begin your evaluation</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Test Selection */}
        <div className="space-y-3">
          <h3 className="font-semibold text-gray-900">Select Fitness Test</h3>
          <div className="grid gap-3">
            {fitnessTests.map((test) => {
              const IconComponent = test.icon;
              return (
                <Card 
                  key={test.id} 
                  className="border border-gray-200 hover:border-primary/50 transition-colors cursor-pointer"
                  onClick={() => setSelectedTest(test)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <IconComponent className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium">{test.name}</h4>
                          <Badge variant="secondary" className="text-xs">
                            {test.duration}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600">{test.description}</p>
                      </div>
                      <Play className="w-5 h-5 text-primary" />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* AI Features Info */}
        <Card className="bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-amber-800">
              <Zap className="w-5 h-5" />
              AI-Powered Analysis
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-sm">Cheat Detection</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-sm">Form Analysis</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-sm">Real-time Feedback</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-sm">Performance Metrics</span>
              </div>
            </div>
            <div className="bg-white rounded-lg p-3 border border-amber-200">
              <p className="text-sm text-amber-800">
                <AlertTriangle className="w-4 h-4 inline mr-2" />
                Ensure good lighting and stable camera position for best results
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}