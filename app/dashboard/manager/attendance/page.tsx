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
  Clock, Calendar, Users, TrendingUp, AlertCircle, 
  CheckCircle, Search, Filter, Eye, MessageSquare,
  Bot, BarChart3, MapPin, Coffee, LogOut
} from 'lucide-react';

export default function ManagerAttendancePage() {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');

  const attendanceStats = {
    teamSize: 12,
    presentToday: 10,
    avgAttendance: 94,
    lateArrivals: 2
  };

  const teamAttendance = [
    {
      id: 1,
      name: 'Sarah Johnson',
      position: 'Senior Software Engineer',
      avatar: 'SJ',
      status: 'present',
      checkIn: '09:00 AM',
      checkOut: '--',
      hoursWorked: 7.5,
      location: 'Office',
      attendanceRate: 98
    },
    {
      id: 2,
      name: 'Alex Chen',
      position: 'Full Stack Developer',
      avatar: 'AC',
      status: 'present',
      checkIn: '09:15 AM',
      checkOut: '--',
      hoursWorked: 7.25,
      location: 'Remote',
      attendanceRate: 95
    },
    {
      id: 3,
      name: 'Maria Rodriguez',
      position: 'UI/UX Designer',
      avatar: 'MR',
      status: 'present',
      checkIn: '08:45 AM',
      checkOut: '--',
      hoursWorked: 8,
      location: 'Office',
      attendanceRate: 99
    },
    {
      id: 4,
      name: 'David Kim',
      position: 'DevOps Engineer',
      avatar: 'DK',
      status: 'late',
      checkIn: '09:30 AM',
      checkOut: '--',
      hoursWorked: 7,
      location: 'Office',
      attendanceRate: 92
    },
    {
      id: 5,
      name: 'Emily Zhang',
      position: 'QA Engineer',
      avatar: 'EZ',
      status: 'absent',
      checkIn: '--',
      checkOut: '--',
      hoursWorked: 0,
      location: '--',
      attendanceRate: 96
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'present': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'late': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'absent': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const filteredAttendance = teamAttendance.filter(member =>
    member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    member.position.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DashboardLayout userRole="manager">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Team Attendance</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Monitor and manage your team's attendance and working hours
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button className="bg-gradient-to-r from-blue-600 to-teal-600">
              <Bot className="w-4 h-4 mr-2" />
              AI Attendance Insights
            </Button>
            <Button variant="outline">
              <BarChart3 className="w-4 h-4 mr-2" />
              Attendance Reports
            </Button>
          </div>
        </div>

        {/* Attendance Overview Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Team Size</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{attendanceStats.teamSize}</p>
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
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Present Today</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{attendanceStats.presentToday}</p>
                  <p className="text-sm text-green-600 mt-1">
                    {Math.round((attendanceStats.presentToday / attendanceStats.teamSize) * 100)}% attendance
                  </p>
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
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Avg Attendance</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{attendanceStats.avgAttendance}%</p>
                  <p className="text-sm text-blue-600 mt-1">This month</p>
                </div>
                <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full">
                  <TrendingUp className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Late Arrivals</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{attendanceStats.lateArrivals}</p>
                  <p className="text-sm text-orange-600 mt-1">Today</p>
                </div>
                <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-full">
                  <AlertCircle className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Today's Overview</TabsTrigger>
            <TabsTrigger value="weekly">Weekly View</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          {/* Today's Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                  <CardTitle className="text-xl">Team Attendance Today</CardTitle>
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <Input
                        placeholder="Search team members..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 w-64"
                      />
                    </div>
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" />
                      Filter
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {filteredAttendance.map((member) => (
                  <div key={member.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-4">
                        <Avatar className="w-12 h-12">
                          <AvatarImage src="" alt={member.name} />
                          <AvatarFallback className="bg-gradient-to-r from-blue-600 to-teal-600 text-white">
                            {member.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{member.name}</h3>
                          <p className="text-sm text-slate-600 dark:text-slate-400">{member.position}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={getStatusColor(member.status)}>
                          {member.status.charAt(0).toUpperCase() + member.status.slice(1)}
                        </Badge>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                          {member.attendanceRate}% this month
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <Coffee className="w-5 h-5 text-blue-600 mx-auto mb-1" />
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Check In</p>
                        <p className="text-lg font-bold text-blue-600">{member.checkIn}</p>
                      </div>
                      <div className="text-center p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                        <LogOut className="w-5 h-5 text-orange-600 mx-auto mb-1" />
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Check Out</p>
                        <p className="text-lg font-bold text-orange-600">{member.checkOut}</p>
                      </div>
                      <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <Clock className="w-5 h-5 text-green-600 mx-auto mb-1" />
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Hours</p>
                        <p className="text-lg font-bold text-green-600">{member.hoursWorked}h</p>
                      </div>
                      <div className="text-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                        <MapPin className="w-5 h-5 text-purple-600 mx-auto mb-1" />
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Location</p>
                        <p className="text-lg font-bold text-purple-600">{member.location}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-slate-600 dark:text-slate-400">Monthly Attendance:</span>
                        <Progress value={member.attendanceRate} className="w-20 h-2" />
                        <span className="text-sm font-medium text-slate-900 dark:text-white">{member.attendanceRate}%</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-1" />
                          Details
                        </Button>
                        <Button variant="outline" size="sm">
                          <MessageSquare className="w-4 h-4 mr-1" />
                          Message
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Weekly View Tab */}
          <TabsContent value="weekly" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Weekly Attendance View</CardTitle>
                <CardDescription>Team attendance patterns for this week</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Calendar className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Weekly View Coming Soon</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-4">
                    Detailed weekly attendance tracking and analytics will be available here.
                  </p>
                  <Button variant="outline">
                    View Calendar
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Attendance Reports</CardTitle>
                <CardDescription>Generate and download attendance reports</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <BarChart3 className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Advanced Reports</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-4">
                    Comprehensive attendance reporting and analytics tools coming soon.
                  </p>
                  <Button variant="outline">
                    Generate Report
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