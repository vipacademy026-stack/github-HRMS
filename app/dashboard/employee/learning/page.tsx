'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  BookOpen, Play, Clock, Star, Award, Search, 
  Filter, TrendingUp, Users, Bot, Zap,
  CheckCircle, PlayCircle, FileText, Calendar
} from 'lucide-react';

export default function LearningPage() {
  const [activeTab, setActiveTab] = useState('courses');

  const courses = [
    {
      id: 1,
      title: 'Advanced React Development',
      instructor: 'Sarah Chen',
      duration: '8 hours',
      progress: 65,
      rating: 4.8,
      enrolled: 1247,
      category: 'Technical',
      level: 'Advanced',
      status: 'in-progress'
    },
    {
      id: 2,
      title: 'Leadership in Tech',
      instructor: 'Michael Rodriguez',
      duration: '6 hours',
      progress: 0,
      rating: 4.9,
      enrolled: 892,
      category: 'Leadership',
      level: 'Intermediate',
      status: 'not-started'
    },
    {
      id: 3,
      title: 'System Design Fundamentals',
      instructor: 'Alex Johnson',
      duration: '12 hours',
      progress: 100,
      rating: 4.7,
      enrolled: 2156,
      category: 'Technical',
      level: 'Intermediate',
      status: 'completed'
    }
  ];

  const learningPaths = [
    {
      id: 1,
      title: 'Full Stack Developer Path',
      courses: 8,
      duration: '45 hours',
      progress: 37,
      description: 'Master modern web development from frontend to backend'
    },
    {
      id: 2,
      title: 'Technical Leadership Track',
      courses: 6,
      duration: '32 hours',
      progress: 12,
      description: 'Develop skills to lead engineering teams effectively'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'in-progress': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'not-started': return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'Advanced': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  return (
    <DashboardLayout userRole="employee">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Learning & Development</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Enhance your skills with personalized learning paths and courses
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button className="bg-gradient-to-r from-blue-600 to-teal-600">
              <Bot className="w-4 h-4 mr-2" />
              AI Learning Assistant
            </Button>
            <Button variant="outline">
              <TrendingUp className="w-4 h-4 mr-2" />
              My Progress
            </Button>
          </div>
        </div>

        {/* Learning Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Courses Enrolled</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">12</p>
                </div>
                <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
                  <BookOpen className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Completed</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">8</p>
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
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Learning Hours</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">47.5h</p>
                </div>
                <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full">
                  <Clock className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Certificates</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">5</p>
                </div>
                <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-full">
                  <Award className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="courses">My Courses</TabsTrigger>
            <TabsTrigger value="paths">Learning Paths</TabsTrigger>
            <TabsTrigger value="catalog">Course Catalog</TabsTrigger>
          </TabsList>

          {/* My Courses Tab */}
          <TabsContent value="courses" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <Card>
                  <CardHeader>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                      <CardTitle className="text-xl">My Courses</CardTitle>
                      <div className="flex items-center space-x-3">
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                          <Input placeholder="Search courses..." className="pl-10 w-64" />
                        </div>
                        <Button variant="outline" size="sm">
                          <Filter className="w-4 h-4 mr-2" />
                          Filter
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {courses.map((course) => (
                      <div key={course.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{course.title}</h3>
                              <Badge className={getStatusColor(course.status)}>
                                {course.status.replace('-', ' ')}
                              </Badge>
                              <Badge className={getLevelColor(course.level)}>{course.level}</Badge>
                            </div>
                            <div className="flex items-center space-x-4 text-sm text-slate-600 dark:text-slate-400">
                              <span className="flex items-center space-x-1">
                                <Users className="w-4 h-4" />
                                <span>{course.instructor}</span>
                              </span>
                              <span className="flex items-center space-x-1">
                                <Clock className="w-4 h-4" />
                                <span>{course.duration}</span>
                              </span>
                              <span className="flex items-center space-x-1">
                                <Star className="w-4 h-4 text-yellow-500" />
                                <span>{course.rating}</span>
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        {course.status !== 'not-started' && (
                          <div className="space-y-2 mb-4">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-slate-600 dark:text-slate-400">Progress</span>
                              <span className="font-medium text-slate-900 dark:text-white">{course.progress}%</span>
                            </div>
                            <Progress value={course.progress} className="h-2" />
                          </div>
                        )}

                        <div className="flex items-center justify-between">
                          <p className="text-sm text-slate-500 dark:text-slate-400">
                            {course.enrolled.toLocaleString()} students enrolled
                          </p>
                          <div className="flex items-center space-x-2">
                            {course.status === 'completed' ? (
                              <Button variant="outline" size="sm">
                                <Award className="w-4 h-4 mr-1" />
                                Certificate
                              </Button>
                            ) : (
                              <Button size="sm" className="bg-gradient-to-r from-blue-600 to-teal-600">
                                <PlayCircle className="w-4 h-4 mr-1" />
                                {course.status === 'not-started' ? 'Start Course' : 'Continue'}
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* AI Learning Insights */}
                <Card className="border-2 border-purple-200 dark:border-purple-800 bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-950/50 dark:to-indigo-950/50">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center text-lg">
                      <Bot className="w-5 h-5 mr-2 text-purple-600" />
                      AI Learning Insights
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-3 bg-white/60 dark:bg-slate-800/60 rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <Zap className="w-4 h-4 text-yellow-600" />
                        <p className="text-sm font-medium text-slate-900 dark:text-white">Recommended Next</p>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        Based on your React progress, consider "Advanced TypeScript" to enhance your skills.
                      </p>
                    </div>
                    <div className="p-3 bg-white/60 dark:bg-slate-800/60 rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <TrendingUp className="w-4 h-4 text-green-600" />
                        <p className="text-sm font-medium text-slate-900 dark:text-white">Learning Streak</p>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        You're on a 7-day learning streak! Keep it up to reach your monthly goal.
                      </p>
                    </div>
                    <Button size="sm" variant="outline" className="w-full">
                      Get Personalized Plan
                    </Button>
                  </CardContent>
                </Card>

                {/* Upcoming Deadlines */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center">
                      <Calendar className="w-5 h-5 mr-2" />
                      Upcoming Deadlines
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {[
                      { course: 'Advanced React', deadline: 'Dec 25, 2024', urgent: true },
                      { course: 'System Design', deadline: 'Jan 15, 2025', urgent: false },
                      { course: 'Leadership Track', deadline: 'Feb 1, 2025', urgent: false }
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                        <div>
                          <p className="font-medium text-slate-900 dark:text-white">{item.course}</p>
                          <p className="text-sm text-slate-600 dark:text-slate-400">{item.deadline}</p>
                        </div>
                        {item.urgent && (
                          <Badge variant="destructive" className="text-xs">Urgent</Badge>
                        )}
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Learning Paths Tab */}
          <TabsContent value="paths" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Learning Paths</CardTitle>
                <CardDescription>Structured learning journeys to achieve your career goals</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {learningPaths.map((path) => (
                  <div key={path.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">{path.title}</h3>
                        <p className="text-slate-600 dark:text-slate-400 mb-4">{path.description}</p>
                        <div className="flex items-center space-x-6 text-sm text-slate-600 dark:text-slate-400">
                          <span className="flex items-center space-x-1">
                            <BookOpen className="w-4 h-4" />
                            <span>{path.courses} courses</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Clock className="w-4 h-4" />
                            <span>{path.duration}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600 dark:text-slate-400">Overall Progress</span>
                        <span className="font-medium text-slate-900 dark:text-white">{path.progress}%</span>
                      </div>
                      <Progress value={path.progress} className="h-3" />
                    </div>

                    <div className="flex items-center justify-end">
                      <Button className="bg-gradient-to-r from-blue-600 to-teal-600">
                        Continue Learning Path
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Course Catalog Tab */}
          <TabsContent value="catalog" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Course Catalog</CardTitle>
                <CardDescription>Explore all available courses and start learning something new</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <BookOpen className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Course Catalog Coming Soon</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-4">
                    We're building an extensive catalog of courses across various domains.
                  </p>
                  <Button variant="outline">
                    Request Course Suggestions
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