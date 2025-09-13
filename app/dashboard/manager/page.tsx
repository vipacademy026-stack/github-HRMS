'use client';

import { useAuth } from '@/hooks/use-auth';
import { AuthGuard } from '@/components/auth/auth-guard';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Users, TrendingUp, AlertCircle, CheckCircle, Clock,
  Calendar, Target, MessageSquare, Bot, BarChart3,
  ArrowUp, ArrowDown, Eye, UserCheck, Coffee
} from 'lucide-react';
import { toast } from 'sonner';
import { testDatabaseConnection } from '@/lib/database-test';

export default function ManagerDashboard() {
  const { user } = useAuth();
  const router = useRouter();

  const handleAITeamInsights = () => {
    router.push('/dashboard/manager/ai-summaries');
  };

  const handleViewReports = () => {
    router.push('/dashboard/manager/team');
  };

  const handleViewDetails = () => {
    router.push('/dashboard/manager/performance');
  };

  const handleScheduleTeamMeeting = () => {
    toast.success('Team meeting scheduled for tomorrow at 10:00 AM');
  };

  const handleSendTeamAnnouncement = () => {
    toast.success('Team announcement sent to all members');
  };

  const handleReviewTeamGoals = () => {
    router.push('/dashboard/manager/goals');
  };

  const handleGenerateTeamReport = () => {
    toast.success('Generating team performance report...');
    setTimeout(() => {
      toast.success('Team report generated successfully');
    }, 2000);
  };

  const handleTestDatabase = async () => {
    toast.info('Testing database connection...');
    await testDatabaseConnection();
  };
  const handleViewAllAIInsights = () => {
    router.push('/dashboard/manager/ai-summaries');
  };

  return (
    <AuthGuard requiredRole="manager">
      <DashboardLayout userRole="manager">
        <div className="space-y-8">
          {/* Welcome Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                Welcome back, {user?.first_name || 'Manager'}! 👨‍💼
              </h1>
              <p className="text-slate-600 dark:text-slate-400 mt-1">
                Here's how your team is performing today.
              </p>
            </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button 
              className="bg-gradient-to-r from-blue-600 to-teal-600"
              onClick={handleAITeamInsights}
            >
              <Bot className="w-4 h-4 mr-2" />
              AI Team Insights
            </Button>
            <Button variant="outline" onClick={handleViewReports}>
              <BarChart3 className="w-4 h-4 mr-2" />
              View Reports
            </Button>
            <Button variant="outline" onClick={handleTestDatabase}>
              <BarChart3 className="w-4 h-4 mr-2" />
              Test DB
            </Button>
          </div>
        </div>

        {/* Team Overview Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Team Size</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">12</p>
                  <div className="flex items-center mt-2">
                    <ArrowUp className="w-4 h-4 text-green-500 mr-1" />
                    <span className="text-sm text-green-600">2 new this month</span>
                  </div>
                </div>
                <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Pending Approvals</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">7</p>
                  <div className="flex items-center mt-2">
                    <AlertCircle className="w-4 h-4 text-orange-500 mr-1" />
                    <span className="text-sm text-orange-600">3 urgent</span>
                  </div>
                </div>
                <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-full">
                  <Clock className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Team Performance</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">87%</p>
                  <div className="flex items-center mt-2">
                    <ArrowUp className="w-4 h-4 text-green-500 mr-1" />
                    <span className="text-sm text-green-600">+5% from last quarter</span>
                  </div>
                </div>
                <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Active Projects</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">8</p>
                  <div className="flex items-center mt-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-1" />
                    <span className="text-sm text-green-600">6 on track</span>
                  </div>
                </div>
                <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full">
                  <Target className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Pending Approvals */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                <CardTitle className="text-xl font-semibold">Pending Approvals</CardTitle>
                <Badge variant="destructive" className="text-xs">
                  7 pending
                </Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  {
                    name: 'Sarah Johnson',
                    avatar: 'SJ',
                    request: 'Annual Leave Request',
                    details: 'Dec 23 - Jan 2 (7 working days)',
                    priority: 'high',
                    submitted: '2 hours ago'
                  },
                  {
                    name: 'Alex Chen',
                    avatar: 'AC',
                    request: 'Training Budget Approval',
                    details: 'AWS Solutions Architect Course - $2,500',
                    priority: 'medium',
                    submitted: '1 day ago'
                  },
                  {
                    name: 'Maria Rodriguez',
                    avatar: 'MR',
                    request: 'Remote Work Extension',
                    details: 'Work from home for 3 more months',
                    priority: 'low',
                    submitted: '2 days ago'
                  }
                ].map((approval, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src="" alt={approval.name} />
                        <AvatarFallback className="bg-gradient-to-r from-blue-600 to-teal-600 text-white">
                          {approval.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white">{approval.name}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{approval.request}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-500">{approval.details}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Badge 
                        variant={approval.priority === 'high' ? 'destructive' : approval.priority === 'medium' ? 'default' : 'secondary'}
                      >
                        {approval.priority}
                      </Badge>
                      <div className="flex space-x-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={handleViewDetails}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="default"
                          onClick={() => toast.success(`Approved request for ${approval.name}`)}
                        >
                          Approve
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Team Performance Overview */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                <CardTitle className="text-xl font-semibold">Team Performance Overview</CardTitle>
                <Button variant="outline" size="sm" onClick={handleViewDetails}>
                  View Details
                </Button>
              </CardHeader>
              <CardContent className="space-y-6">
                {[
                  {
                    name: 'Sarah Johnson',
                    avatar: 'SJ',
                    role: 'Senior Developer',
                    goals: 4,
                    completed: 3,
                    performance: 92,
                    status: 'excellent'
                  },
                  {
                    name: 'Alex Chen',
                    avatar: 'AC',
                    role: 'Full Stack Developer',
                    goals: 5,
                    completed: 4,
                    performance: 88,
                    status: 'good'
                  },
                  {
                    name: 'Maria Rodriguez',
                    avatar: 'MR',
                    role: 'UI/UX Designer',
                    goals: 3,
                    completed: 2,
                    performance: 85,
                    status: 'good'
                  },
                  {
                    name: 'David Kim',
                    avatar: 'DK',
                    role: 'DevOps Engineer',
                    goals: 4,
                    completed: 2,
                    performance: 75,
                    status: 'needs-improvement'
                  }
                ].map((member, index) => (
                  <div key={index} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <Avatar className="w-10 h-10">
                          <AvatarImage src="" alt={member.name} />
                          <AvatarFallback className="bg-gradient-to-r from-blue-600 to-teal-600 text-white">
                            {member.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-slate-900 dark:text-white">{member.name}</p>
                          <p className="text-sm text-slate-600 dark:text-slate-400">{member.role}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-slate-900 dark:text-white">
                          {member.completed}/{member.goals} Goals
                        </p>
                        <Badge 
                          variant={member.status === 'excellent' ? 'default' : member.status === 'good' ? 'secondary' : 'destructive'}
                          className="mt-1"
                        >
                          {member.status === 'excellent' ? 'Excellent' : member.status === 'good' ? 'Good' : 'Needs Improvement'}
                        </Badge>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600 dark:text-slate-400">Performance Score</span>
                        <span className="font-medium text-slate-900 dark:text-white">{member.performance}%</span>
                      </div>
                      <Progress value={member.performance} className="h-2" />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* AI Manager Insights */}
            <Card className="border-2 border-blue-200 dark:border-blue-800 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/50 dark:to-indigo-950/50">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center text-lg">
                  <Bot className="w-5 h-5 mr-2 text-blue-600" />
                  AI Manager Insights
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-3 bg-white/60 dark:bg-slate-800/60 rounded-lg">
                  <p className="text-sm font-medium text-slate-900 dark:text-white mb-2">
                    🎯 Team Productivity Alert
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Your team's productivity has increased by 15% this month. Consider discussing workload balance in the next team meeting.
                  </p>
                </div>
                <div className="p-3 bg-white/60 dark:bg-slate-800/60 rounded-lg">
                  <p className="text-sm font-medium text-slate-900 dark:text-white mb-2">
                    💡 Development Suggestion
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    David Kim might benefit from additional DevOps training. Consider enrolling him in the Kubernetes certification program.
                  </p>
                </div>
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="w-full"
                  onClick={handleViewAllAIInsights}
                >
                  View All AI Insights
                </Button>
              </CardContent>
            </Card>

            {/* Team Activity */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Recent Team Activity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  {
                    icon: CheckCircle,
                    text: 'Sarah completed Q4 Performance Review',
                    time: '1 hour ago',
                    color: 'text-green-600'
                  },
                  {
                    icon: MessageSquare,
                    text: 'Alex submitted training request',
                    time: '3 hours ago',
                    color: 'text-blue-600'
                  },
                  {
                    icon: Coffee,
                    text: 'Maria clocked in',
                    time: '4 hours ago',
                    color: 'text-orange-600'
                  },
                  {
                    icon: UserCheck,
                    text: 'David updated project status',
                    time: '5 hours ago',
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

            {/* Quick Team Actions */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Quick Team Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full justify-start" 
                  size="sm"
                  onClick={handleScheduleTeamMeeting}
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Team Meeting
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start" 
                  size="sm"
                  onClick={handleSendTeamAnnouncement}
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Send Team Announcement
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start" 
                  size="sm"
                  onClick={handleReviewTeamGoals}
                >
                  <Target className="w-4 h-4 mr-2" />
                  Review Team Goals
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start" 
                  size="sm"
                  onClick={handleGenerateTeamReport}
                >
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Generate Team Report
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