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
  Users, Search, Filter, MessageSquare, Calendar, 
  Target, TrendingUp, Star, Award, Clock, MapPin,
  Phone, Mail, Edit, Plus, Bot, BarChart3,
  Coffee, CheckCircle, AlertCircle
} from 'lucide-react';

export default function TeamOverviewPage() {
  const [activeTab, setActiveTab] = useState('overview');

  const teamMembers = [
    {
      id: 1,
      name: 'Sarah Johnson',
      position: 'Senior Software Engineer',
      avatar: 'SJ',
      email: 'sarah.johnson@company.com',
      phone: '+1 (555) 123-4567',
      location: 'San Francisco, CA',
      status: 'active',
      performance: 92,
      goalsCompleted: 3,
      totalGoals: 4,
      lastActive: '2 hours ago',
      skills: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
      currentProjects: ['Mobile App Redesign', 'API Migration'],
      joinDate: '2022-03-15'
    },
    {
      id: 2,
      name: 'Alex Chen',
      position: 'Full Stack Developer',
      avatar: 'AC',
      email: 'alex.chen@company.com',
      phone: '+1 (555) 234-5678',
      location: 'Seattle, WA',
      status: 'active',
      performance: 88,
      goalsCompleted: 4,
      totalGoals: 5,
      lastActive: '1 hour ago',
      skills: ['Vue.js', 'Python', 'AWS', 'Docker'],
      currentProjects: ['E-commerce Platform', 'Data Analytics Dashboard'],
      joinDate: '2021-08-22'
    },
    {
      id: 3,
      name: 'Maria Rodriguez',
      position: 'UI/UX Designer',
      avatar: 'MR',
      email: 'maria.rodriguez@company.com',
      phone: '+1 (555) 345-6789',
      location: 'Austin, TX',
      status: 'active',
      performance: 85,
      goalsCompleted: 2,
      totalGoals: 3,
      lastActive: '30 minutes ago',
      skills: ['Figma', 'Adobe Creative Suite', 'Prototyping', 'User Research'],
      currentProjects: ['Design System Update', 'Mobile UX Optimization'],
      joinDate: '2023-01-10'
    },
    {
      id: 4,
      name: 'David Kim',
      position: 'DevOps Engineer',
      avatar: 'DK',
      email: 'david.kim@company.com',
      phone: '+1 (555) 456-7890',
      location: 'Remote',
      status: 'active',
      performance: 75,
      goalsCompleted: 2,
      totalGoals: 4,
      lastActive: '4 hours ago',
      skills: ['Kubernetes', 'Jenkins', 'Terraform', 'Monitoring'],
      currentProjects: ['Infrastructure Scaling', 'CI/CD Pipeline'],
      joinDate: '2022-11-03'
    }
  ];

  const teamMetrics = {
    totalMembers: 12,
    activeProjects: 8,
    avgPerformance: 85,
    goalsOnTrack: 89,
    teamSatisfaction: 4.2
  };

  const getPerformanceColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'away': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'offline': return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  return (
    <DashboardLayout userRole="manager">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Team Overview</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Monitor your team's performance, goals, and well-being
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button className="bg-gradient-to-r from-blue-600 to-teal-600">
              <Bot className="w-4 h-4 mr-2" />
              Team AI Insights
            </Button>
            <Button variant="outline">
              <BarChart3 className="w-4 h-4 mr-2" />
              Team Analytics
            </Button>
          </div>
        </div>

        {/* Team Metrics Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6 text-center">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full w-fit mx-auto mb-3">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{teamMetrics.totalMembers}</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">Team Members</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6 text-center">
              <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full w-fit mx-auto mb-3">
                <Target className="w-6 h-6 text-purple-600" />
              </div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{teamMetrics.activeProjects}</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">Active Projects</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6 text-center">
              <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full w-fit mx-auto mb-3">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{teamMetrics.avgPerformance}%</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">Avg Performance</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6 text-center">
              <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-full w-fit mx-auto mb-3">
                <CheckCircle className="w-6 h-6 text-orange-600" />
              </div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{teamMetrics.goalsOnTrack}%</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">Goals On Track</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6 text-center">
              <div className="p-3 bg-yellow-100 dark:bg-yellow-900/20 rounded-full w-fit mx-auto mb-3">
                <Star className="w-6 h-6 text-yellow-600" />
              </div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{teamMetrics.teamSatisfaction}/5</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">Satisfaction</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Team Overview</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="goals">Goals & Projects</TabsTrigger>
          </TabsList>

          {/* Team Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                  <CardTitle className="text-xl">Team Members</CardTitle>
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
                {teamMembers.map((member) => (
                  <div key={member.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start space-x-4">
                        <div className="relative">
                          <Avatar className="w-12 h-12">
                            <AvatarImage src="" alt={member.name} />
                            <AvatarFallback className="bg-gradient-to-r from-blue-600 to-teal-600 text-white">
                              {member.avatar}
                            </AvatarFallback>
                          </Avatar>
                          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white dark:border-slate-800 rounded-full"></div>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{member.name}</h3>
                          <p className="text-sm text-slate-600 dark:text-slate-400">{member.position}</p>
                          <div className="flex items-center space-x-4 text-sm text-slate-500 dark:text-slate-500 mt-2">
                            <span className="flex items-center space-x-1">
                              <MapPin className="w-3 h-3" />
                              <span>{member.location}</span>
                            </span>
                            <span className="flex items-center space-x-1">
                              <Clock className="w-3 h-3" />
                              <span>Last active {member.lastActive}</span>
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={getStatusColor(member.status)}>{member.status}</Badge>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                          Performance: <span className={`font-semibold ${getPerformanceColor(member.performance)}`}>
                            {member.performance}%
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <div>
                          <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Skills</h4>
                          <div className="flex flex-wrap gap-2">
                            {member.skills.map((skill, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Current Projects</h4>
                          <div className="space-y-1">
                            {member.currentProjects.map((project, index) => (
                              <p key={index} className="text-sm text-slate-600 dark:text-slate-400">• {project}</p>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300">Goals Progress</h4>
                            <span className="text-sm text-slate-600 dark:text-slate-400">
                              {member.goalsCompleted}/{member.totalGoals}
                            </span>
                          </div>
                          <Progress value={(member.goalsCompleted / member.totalGoals) * 100} className="h-2" />
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm">
                            <MessageSquare className="w-4 h-4 mr-1" />
                            Message
                          </Button>
                          <Button variant="outline" size="sm">
                            <Calendar className="w-4 h-4 mr-1" />
                            1:1 Meeting
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="w-4 h-4 mr-1" />
                            Review
                          </Button>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                      <div className="flex items-center space-x-4 text-sm text-slate-500 dark:text-slate-500">
                        <span className="flex items-center space-x-1">
                          <Mail className="w-3 h-3" />
                          <span>{member.email}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Phone className="w-3 h-3" />
                          <span>{member.phone}</span>
                        </span>
                      </div>
                      <p className="text-sm text-slate-400">
                        Joined {new Date(member.joinDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Performance Tab */}
          <TabsContent value="performance" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2" />
                    Performance Distribution
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {teamMembers.map((member) => (
                    <div key={member.id} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback className="bg-gradient-to-r from-blue-600 to-teal-600 text-white text-sm">
                            {member.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium text-slate-900 dark:text-white">{member.name}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Progress value={member.performance} className="w-24 h-2" />
                        <span className={`font-semibold ${getPerformanceColor(member.performance)}`}>
                          {member.performance}%
                        </span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Award className="w-5 h-5 mr-2" />
                    Top Performers
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {teamMembers
                    .sort((a, b) => b.performance - a.performance)
                    .slice(0, 3)
                    .map((member, index) => (
                      <div key={member.id} className="flex items-center space-x-4 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                        <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full text-white font-bold text-sm">
                          {index + 1}
                        </div>
                        <Avatar className="w-10 h-10">
                          <AvatarFallback className="bg-gradient-to-r from-blue-600 to-teal-600 text-white">
                            {member.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <p className="font-medium text-slate-900 dark:text-white">{member.name}</p>
                          <p className="text-sm text-slate-600 dark:text-slate-400">{member.position}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-green-600">{member.performance}%</p>
                          <p className="text-xs text-slate-500 dark:text-slate-500">
                            {member.goalsCompleted}/{member.totalGoals} goals
                          </p>
                        </div>
                      </div>
                    ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Goals & Projects Tab */}
          <TabsContent value="goals" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Target className="w-5 h-5 mr-2" />
                  Team Goals Overview
                </CardTitle>
                <CardDescription>Track progress across individual and team objectives</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {teamMembers.map((member) => (
                  <div key={member.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <Avatar className="w-10 h-10">
                          <AvatarFallback className="bg-gradient-to-r from-blue-600 to-teal-600 text-white">
                            {member.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-slate-900 dark:text-white">{member.name}</p>
                          <p className="text-sm text-slate-600 dark:text-slate-400">{member.position}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-slate-900 dark:text-white">
                          {member.goalsCompleted}/{member.totalGoals} Goals Complete
                        </p>
                        <Progress 
                          value={(member.goalsCompleted / member.totalGoals) * 100} 
                          className="w-24 h-2 mt-1" 
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300">Current Projects</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {member.currentProjects.map((project, index) => (
                          <div key={index} className="flex items-center space-x-2 p-2 bg-slate-50 dark:bg-slate-800/50 rounded">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            <span className="text-sm text-slate-700 dark:text-slate-300">{project}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}