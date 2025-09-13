'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  TrendingUp, Users, Target, Star, Award, Search, 
  Filter, Eye, MessageSquare, Calendar, Bot,
  BarChart3, CheckCircle, AlertTriangle, Clock
} from 'lucide-react';

export default function ManagerPerformancePage() {
  const [activeTab, setActiveTab] = useState('overview');

  const teamPerformance = [
    {
      id: 1,
      name: 'Sarah Johnson',
      position: 'Senior Software Engineer',
      avatar: 'SJ',
      overallScore: 92,
      goals: { completed: 3, total: 4 },
      lastReview: '2024-11-15',
      status: 'excellent',
      metrics: {
        technical: 95,
        communication: 88,
        leadership: 90,
        innovation: 94
      }
    },
    {
      id: 2,
      name: 'Alex Chen',
      position: 'Full Stack Developer',
      avatar: 'AC',
      overallScore: 88,
      goals: { completed: 4, total: 5 },
      lastReview: '2024-11-10',
      status: 'good',
      metrics: {
        technical: 90,
        communication: 85,
        leadership: 82,
        innovation: 88
      }
    },
    {
      id: 3,
      name: 'Maria Rodriguez',
      position: 'UI/UX Designer',
      avatar: 'MR',
      overallScore: 85,
      goals: { completed: 2, total: 3 },
      lastReview: '2024-11-08',
      status: 'good',
      metrics: {
        technical: 88,
        communication: 90,
        leadership: 78,
        innovation: 85
      }
    },
    {
      id: 4,
      name: 'David Kim',
      position: 'DevOps Engineer',
      avatar: 'DK',
      overallScore: 75,
      goals: { completed: 2, total: 4 },
      lastReview: '2024-11-05',
      status: 'needs-improvement',
      metrics: {
        technical: 80,
        communication: 70,
        leadership: 65,
        innovation: 75
      }
    }
  ];

  const performanceMetrics = {
    teamAverage: 85,
    topPerformer: 'Sarah Johnson',
    improvementNeeded: 1,
    reviewsCompleted: 12,
    reviewsPending: 3
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'good': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'needs-improvement': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-blue-600';
    if (score >= 70) return 'text-orange-600';
    return 'text-red-600';
  };

  return (
    <DashboardLayout userRole="manager">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Team Performance</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Monitor and manage your team's performance and development
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button className="bg-gradient-to-r from-blue-600 to-teal-600">
              <Bot className="w-4 h-4 mr-2" />
              AI Performance Insights
            </Button>
            <Button variant="outline">
              <BarChart3 className="w-4 h-4 mr-2" />
              Performance Reports
            </Button>
          </div>
        </div>

        {/* Performance Overview Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Team Average</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{performanceMetrics.teamAverage}%</p>
                </div>
                <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
                  <TrendingUp className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Top Performer</p>
                  <p className="text-lg font-bold text-slate-900 dark:text-white">{performanceMetrics.topPerformer}</p>
                </div>
                <div className="p-3 bg-yellow-100 dark:bg-yellow-900/20 rounded-full">
                  <Star className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Need Support</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{performanceMetrics.improvementNeeded}</p>
                </div>
                <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-full">
                  <AlertTriangle className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Reviews Done</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{performanceMetrics.reviewsCompleted}</p>
                </div>
                <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Pending Reviews</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{performanceMetrics.reviewsPending}</p>
                </div>
                <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full">
                  <Clock className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Performance Overview</TabsTrigger>
            <TabsTrigger value="reviews">Performance Reviews</TabsTrigger>
            <TabsTrigger value="goals">Goals & Objectives</TabsTrigger>
          </TabsList>

          {/* Performance Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                  <CardTitle className="text-xl">Team Performance Overview</CardTitle>
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <Input placeholder="Search team members..." className="pl-10 w-64" />
                    </div>
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" />
                      Filter
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {teamPerformance.map((member) => (
                  <div key={member.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start space-x-4">
                        <Avatar className="w-12 h-12">
                          <AvatarImage src="" alt={member.name} />
                          <AvatarFallback className="bg-gradient-to-r from-blue-600 to-teal-600 text-white">
                            {member.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{member.name}</h3>
                          <p className="text-sm text-slate-600 dark:text-slate-400">{member.position}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">
                            Last review: {new Date(member.lastReview).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className={`text-2xl font-bold ${getScoreColor(member.overallScore)}`}>
                            {member.overallScore}%
                          </span>
                        </div>
                        <Badge className={getStatusColor(member.status)}>
                          {member.status.replace('-', ' ')}
                        </Badge>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <h4 className="font-medium text-slate-900 dark:text-white">Performance Metrics</h4>
                        {Object.entries(member.metrics).map(([metric, score]) => (
                          <div key={metric} className="space-y-1">
                            <div className="flex justify-between items-center text-sm">
                              <span className="capitalize text-slate-600 dark:text-slate-400">{metric}</span>
                              <span className={`font-medium ${getScoreColor(score)}`}>{score}%</span>
                            </div>
                            <Progress value={score} className="h-2" />
                          </div>
                        ))}
                      </div>
                      <div className="space-y-3">
                        <h4 className="font-medium text-slate-900 dark:text-white">Goals Progress</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-slate-600 dark:text-slate-400">Completed Goals</span>
                            <span className="font-medium text-slate-900 dark:text-white">
                              {member.goals.completed}/{member.goals.total}
                            </span>
                          </div>
                          <Progress value={(member.goals.completed / member.goals.total) * 100} className="h-2" />
                        </div>
                        <div className="flex items-center space-x-2 mt-4">
                          <Button variant="outline" size="sm">
                            <Eye className="w-4 h-4 mr-1" />
                            View Details
                          </Button>
                          <Button variant="outline" size="sm">
                            <MessageSquare className="w-4 h-4 mr-1" />
                            1:1 Meeting
                          </Button>
                          <Button variant="outline" size="sm">
                            <Calendar className="w-4 h-4 mr-1" />
                            Schedule Review
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Performance Reviews Tab */}
          <TabsContent value="reviews" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Performance Reviews</CardTitle>
                <CardDescription>Manage and track performance review cycles</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Award className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Performance Review Center</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-4">
                    Comprehensive performance review management coming soon.
                  </p>
                  <Button variant="outline">
                    Start Review Cycle
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Goals & Objectives Tab */}
          <TabsContent value="goals" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Team Goals & Objectives</CardTitle>
                <CardDescription>Track and manage team goals and OKRs</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Target className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Goals Management</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-4">
                    Advanced goal tracking and OKR management system coming soon.
                  </p>
                  <Button variant="outline">
                    Set Team Goals
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}