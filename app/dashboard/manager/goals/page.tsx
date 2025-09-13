'use client';

import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Target, TrendingUp, Users, Calendar, CheckCircle, Clock,
  AlertTriangle, Plus, Filter, Search, BarChart3, Bot,
  ArrowUp, ArrowDown, Eye, MessageSquare, Award, Star
} from 'lucide-react';

export default function ManagerGoalsPage() {
  return (
    <DashboardLayout userRole="manager">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
              Team Goals Management 🎯
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Track and manage your team's objectives and key results.
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button className="bg-gradient-to-r from-blue-600 to-teal-600">
              <Plus className="w-4 h-4 mr-2" />
              Set Team Goal
            </Button>
            <Button variant="outline">
              <Bot className="w-4 h-4 mr-2" />
              AI Goal Insights
            </Button>
          </div>
        </div>

        {/* Goals Overview Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Active Goals</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">24</p>
                  <div className="flex items-center mt-2">
                    <ArrowUp className="w-4 h-4 text-green-500 mr-1" />
                    <span className="text-sm text-green-600">3 new this quarter</span>
                  </div>
                </div>
                <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
                  <Target className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Completed Goals</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">18</p>
                  <div className="flex items-center mt-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-1" />
                    <span className="text-sm text-green-600">75% completion rate</span>
                  </div>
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
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">At Risk Goals</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">5</p>
                  <div className="flex items-center mt-2">
                    <AlertTriangle className="w-4 h-4 text-orange-500 mr-1" />
                    <span className="text-sm text-orange-600">Need attention</span>
                  </div>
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
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Team Performance</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">89%</p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                    <span className="text-sm text-green-600">Above target</span>
                  </div>
                </div>
                <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full">
                  <TrendingUp className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Goals Management Tabs */}
        <Tabs defaultValue="team-goals" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="team-goals">Team Goals</TabsTrigger>
            <TabsTrigger value="individual">Individual Goals</TabsTrigger>
            <TabsTrigger value="quarterly">Quarterly OKRs</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="team-goals" className="space-y-6">
            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search team goals..."
                  className="w-full pl-10 pr-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>
              <Button variant="outline">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
            </div>

            {/* Team Goals List */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {[
                {
                  title: 'Q4 Product Launch',
                  description: 'Successfully launch the new customer portal with all planned features',
                  progress: 85,
                  status: 'on-track',
                  priority: 'high',
                  assignees: ['SJ', 'AC', 'MR'],
                  dueDate: 'Dec 31, 2024',
                  category: 'Product'
                },
                {
                  title: 'Team Skill Development',
                  description: 'Complete advanced training programs for all team members',
                  progress: 60,
                  status: 'on-track',
                  priority: 'medium',
                  assignees: ['DK', 'LW', 'TH'],
                  dueDate: 'Jan 15, 2025',
                  category: 'Development'
                },
                {
                  title: 'Customer Satisfaction Improvement',
                  description: 'Achieve 95% customer satisfaction rating through improved support',
                  progress: 40,
                  status: 'at-risk',
                  priority: 'high',
                  assignees: ['SJ', 'MR'],
                  dueDate: 'Dec 15, 2024',
                  category: 'Customer Success'
                },
                {
                  title: 'Code Quality Enhancement',
                  description: 'Reduce technical debt by 30% and improve code coverage to 90%',
                  progress: 75,
                  status: 'on-track',
                  priority: 'medium',
                  assignees: ['AC', 'DK'],
                  dueDate: 'Jan 31, 2025',
                  category: 'Engineering'
                }
              ].map((goal, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg font-semibold mb-2">{goal.title}</CardTitle>
                        <CardDescription className="text-sm">{goal.description}</CardDescription>
                      </div>
                      <Badge 
                        variant={goal.status === 'on-track' ? 'default' : goal.status === 'at-risk' ? 'destructive' : 'secondary'}
                        className="ml-2"
                      >
                        {goal.status === 'on-track' ? 'On Track' : goal.status === 'at-risk' ? 'At Risk' : 'Completed'}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600 dark:text-slate-400">Progress</span>
                        <span className="font-medium text-slate-900 dark:text-white">{goal.progress}%</span>
                      </div>
                      <Progress value={goal.progress} className="h-2" />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-slate-400" />
                        <span className="text-sm text-slate-600 dark:text-slate-400">Due: {goal.dueDate}</span>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {goal.category}
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="flex -space-x-2">
                          {goal.assignees.map((assignee, idx) => (
                            <Avatar key={idx} className="w-6 h-6 border-2 border-white dark:border-slate-800">
                              <AvatarImage src="" alt={assignee} />
                              <AvatarFallback className="bg-gradient-to-r from-blue-600 to-teal-600 text-white text-xs">
                                {assignee}
                              </AvatarFallback>
                            </Avatar>
                          ))}
                        </div>
                        <span className="text-sm text-slate-600 dark:text-slate-400">
                          {goal.assignees.length} assignees
                        </span>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <MessageSquare className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="individual" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Individual Goal Tracking</CardTitle>
                <CardDescription>Monitor individual team member goals and progress</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      name: 'Sarah Johnson',
                      avatar: 'SJ',
                      role: 'Senior Developer',
                      goals: 5,
                      completed: 4,
                      progress: 80
                    },
                    {
                      name: 'Alex Chen',
                      avatar: 'AC',
                      role: 'Full Stack Developer',
                      goals: 4,
                      completed: 3,
                      progress: 75
                    },
                    {
                      name: 'Maria Rodriguez',
                      avatar: 'MR',
                      role: 'UI/UX Designer',
                      goals: 3,
                      completed: 3,
                      progress: 100
                    }
                  ].map((member, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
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
                      <div className="flex items-center space-x-6">
                        <div className="text-center">
                          <p className="text-sm font-medium text-slate-900 dark:text-white">
                            {member.completed}/{member.goals}
                          </p>
                          <p className="text-xs text-slate-600 dark:text-slate-400">Goals</p>
                        </div>
                        <div className="w-24">
                          <Progress value={member.progress} className="h-2" />
                          <p className="text-xs text-center mt-1 text-slate-600 dark:text-slate-400">
                            {member.progress}%
                          </p>
                        </div>
                        <Button size="sm" variant="outline">
                          View Details
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="quarterly" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Quarterly OKRs (Objectives & Key Results)</CardTitle>
                <CardDescription>Track quarterly objectives and measurable key results</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Award className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">
                    Quarterly OKRs Coming Soon
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-4">
                    Advanced OKR tracking and management features will be available soon.
                  </p>
                  <Button variant="outline">
                    <Star className="w-4 h-4 mr-2" />
                    Get Notified
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Goals Analytics & Insights</CardTitle>
                <CardDescription>Detailed analytics and performance insights for team goals</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <BarChart3 className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">
                    Advanced Analytics Coming Soon
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-4">
                    Comprehensive goal analytics and performance insights will be available soon.
                  </p>
                  <Button variant="outline">
                    <Bot className="w-4 h-4 mr-2" />
                    Request Early Access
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