'use client';

import { useAuth } from '@/hooks/use-auth';
import { AuthGuard } from '@/components/auth/auth-guard';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Calendar, Clock, Target, BookOpen, MessageSquare, 
  TrendingUp, Award, Coffee, CheckCircle, AlertCircle,
  Bot, Zap, Users, ArrowRight, Plus
} from 'lucide-react';
import { toast } from 'sonner';
import { testDatabaseConnection } from '@/lib/database-test';

export default function EmployeeDashboard() {
  const { user } = useAuth();
  const router = useRouter();

  const handleAskAIAssistant = () => {
    router.push('/dashboard/employee/ai-assistant');
  };

  const handleQuickAction = (action: string) => {
    const actions = {
      'request-time-off': () => router.push('/dashboard/employee/leave'),
      'submit-expense': () => toast.info('Expense submission form coming soon'),
      'book-meeting-room': () => toast.success('Meeting room booked for 2:00 PM today'),
      'update-profile': () => router.push('/dashboard/employee/profile')
    };
    
    const actionFn = actions[action as keyof typeof actions];
    if (actionFn) actionFn();
  };

  const handleViewInsights = () => {
    toast.info('Detailed AI insights coming soon');
  };

  const handleTestDatabase = async () => {
    toast.info('Testing database connection...');
    await testDatabaseConnection();
  };

  return (
    <AuthGuard requiredRole="employee">
      <DashboardLayout userRole="employee">
        <div className="space-y-8">
          {/* Welcome Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                Welcome back, {user?.first_name || 'Employee'}! 👋
              </h1>
              <p className="text-slate-600 dark:text-slate-400 mt-1">
                Here's what's happening with your work today.
              </p>
            </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button 
              className="bg-gradient-to-r from-blue-600 to-teal-600"
              onClick={handleAskAIAssistant}
            >
              <Bot className="w-4 h-4 mr-2" />
              Ask AI Assistant
            </Button>
            <Button 
              variant="outline"
              onClick={() => toast.info('Quick actions panel opened')}
            >
              <Plus className="w-4 h-4 mr-2" />
              Quick Actions
            </Button>
            <Button variant="outline" onClick={handleTestDatabase}>
              <BarChart3 className="w-4 h-4 mr-2" />
              Test DB
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Leave Balance</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">18 days</p>
                </div>
                <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
                  <Calendar className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">This Week</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">42h 30m</p>
                </div>
                <div className="p-3 bg-teal-100 dark:bg-teal-900/20 rounded-full">
                  <Clock className="w-6 h-6 text-teal-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Goals Progress</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">75%</p>
                </div>
                <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full">
                  <Target className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Learning Hours</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">12.5h</p>
                </div>
                <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full">
                  <BookOpen className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Today's Schedule */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                <CardTitle className="text-xl font-semibold">Today's Schedule</CardTitle>
                <Button variant="outline" size="sm">
                  View Calendar
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { time: '09:00 AM', title: 'Team Standup', type: 'meeting', attendees: 8 },
                  { time: '11:30 AM', title: 'Code Review Session', type: 'work', attendees: 3 },
                  { time: '02:00 PM', title: '1:1 with Manager', type: 'meeting', attendees: 2 },
                  { time: '04:00 PM', title: 'React Training Session', type: 'learning', attendees: 12 }
                ].map((event, index) => (
                  <div key={index} className="flex items-center space-x-4 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                    <div className="flex-shrink-0">
                      <div className={`w-3 h-3 rounded-full ${
                        event.type === 'meeting' ? 'bg-blue-500' :
                        event.type === 'learning' ? 'bg-purple-500' : 'bg-teal-500'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-slate-900 dark:text-white">{event.title}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{event.time}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-slate-400" />
                      <span className="text-sm text-slate-600 dark:text-slate-400">{event.attendees}</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Current Goals */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                <CardTitle className="text-xl font-semibold">Current Goals</CardTitle>
                <Button variant="outline" size="sm">
                  <Target className="w-4 h-4 mr-2" />
                  Manage Goals
                </Button>
              </CardHeader>
              <CardContent className="space-y-6">
                {[
                  { 
                    title: 'Complete React Native Migration',
                    description: 'Migrate legacy mobile app components to React Native',
                    progress: 85,
                    dueDate: 'Dec 15, 2024',
                    priority: 'high'
                  },
                  { 
                    title: 'Achieve AWS Solutions Architect Certification',
                    description: 'Study and pass the AWS SAA-C03 certification exam',
                    progress: 60,
                    dueDate: 'Jan 30, 2025',
                    priority: 'medium'
                  },
                  { 
                    title: 'Mentor 2 Junior Developers',
                    description: 'Provide guidance and support to new team members',
                    progress: 40,
                    dueDate: 'Mar 31, 2025',
                    priority: 'low'
                  }
                ].map((goal, index) => (
                  <div key={index} className="space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-medium text-slate-900 dark:text-white">{goal.title}</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{goal.description}</p>
                      </div>
                      <Badge 
                        variant={goal.priority === 'high' ? 'destructive' : goal.priority === 'medium' ? 'default' : 'secondary'}
                        className="ml-4"
                      >
                        {goal.priority}
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600 dark:text-slate-400">Progress</span>
                        <span className="font-medium text-slate-900 dark:text-white">{goal.progress}%</span>
                      </div>
                      <Progress value={goal.progress} className="h-2" />
                      <p className="text-xs text-slate-500 dark:text-slate-400">Due: {goal.dueDate}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* AI Insights */}
            <Card className="border-2 border-blue-200 dark:border-blue-800 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/50 dark:to-indigo-950/50">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center text-lg">
                  <Bot className="w-5 h-5 mr-2 text-blue-600" />
                  AI Insights
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="p-1.5 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                    <Zap className="w-3 h-3 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">
                      Performance Boost
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      You're 23% ahead on your quarterly goals!
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="p-1.5 bg-green-100 dark:bg-green-900/30 rounded-full">
                    <TrendingUp className="w-3 h-3 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">
                      Learning Recommendation
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Consider taking the "Advanced TypeScript" course
                    </p>
                  </div>
                </div>
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="w-full mt-3"
                  onClick={handleViewInsights}
                >
                  View All Insights
                </Button>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { 
                    icon: CheckCircle, 
                    text: 'Completed "API Security" training',
                    time: '2 hours ago',
                    color: 'text-green-600'
                  },
                  { 
                    icon: MessageSquare, 
                    text: 'Received feedback from Alex Chen',
                    time: '5 hours ago',
                    color: 'text-blue-600'
                  },
                  { 
                    icon: Coffee, 
                    text: 'Clocked in for the day',
                    time: '8 hours ago',
                    color: 'text-orange-600'
                  },
                  { 
                    icon: Award, 
                    text: 'Earned "Team Player" badge',
                    time: '1 day ago',
                    color: 'text-purple-600'
                  }
                ].map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <activity.icon className={`w-4 h-4 mt-0.5 ${activity.color}`} />
                    <div className="flex-1">
                      <p className="text-sm text-slate-900 dark:text-white">{activity.text}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full justify-between" 
                  size="sm"
                  onClick={() => handleQuickAction('request-time-off')}
                >
                  Request Time Off
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-between" 
                  size="sm"
                  onClick={() => handleQuickAction('submit-expense')}
                >
                  Submit Expense
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-between" 
                  size="sm"
                  onClick={() => handleQuickAction('book-meeting-room')}
                >
                  Book Meeting Room
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-between" 
                  size="sm"
                  onClick={() => handleQuickAction('update-profile')}
                >
                  Update Profile
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
        </div>
      </DashboardLayout>
    </AuthGuard>
  );
}