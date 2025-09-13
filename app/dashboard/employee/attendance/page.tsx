'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Clock, Calendar, TrendingUp, CheckCircle, 
  AlertCircle, Coffee, LogOut, MapPin, Bot,
  BarChart3, Timer, Play, Pause, Square
} from 'lucide-react';
import { attendanceApi } from '@/lib/api';
import { useRealtime } from '@/hooks/use-realtime';

export default function EmployeeAttendancePage() {
  const [isCheckedIn, setIsCheckedIn] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeTab, setActiveTab] = useState('today');
  
  // Mock employee ID - in real app this would come from auth context
  const currentEmployeeId = 'emp-001';
  
  // Real-time attendance data
  const { data: attendanceRecords, loading: attendanceLoading } = useRealtime(
    'attendance',
    `employee_id=eq.${currentEmployeeId}`,
    []
  );

  const handleCheckIn = async () => {
    try {
      await attendanceApi.checkIn(currentEmployeeId, 'office');
      setIsCheckedIn(true);
    } catch (error) {
      toast.error('Failed to check in');
    }
  };

  const handleCheckOut = async () => {
    try {
      await attendanceApi.checkOut(currentEmployeeId);
      setIsCheckedIn(false);
    } catch (error) {
      toast.error('Failed to check out');
    }
  };

  const attendanceStats = {
    hoursToday: 7.5,
    hoursThisWeek: 42.5,
    hoursThisMonth: 168,
    attendanceRate: 96
  };

  const todaySchedule = {
    checkIn: '09:00 AM',
    checkOut: '06:00 PM',
    breakStart: '12:00 PM',
    breakEnd: '01:00 PM',
    totalHours: 8,
    workedHours: 7.5
  };

  const weeklyAttendance = [
    { day: 'Monday', date: '2024-12-16', checkIn: '09:00', checkOut: '18:00', hours: 8, status: 'present' },
    { day: 'Tuesday', date: '2024-12-17', checkIn: '09:15', checkOut: '18:15', hours: 8, status: 'present' },
    { day: 'Wednesday', date: '2024-12-18', checkIn: '09:00', checkOut: '18:00', hours: 8, status: 'present' },
    { day: 'Thursday', date: '2024-12-19', checkIn: '09:00', checkOut: '17:30', hours: 7.5, status: 'present' },
    { day: 'Friday', date: '2024-12-20', checkIn: '09:00', checkOut: '--', hours: 0, status: 'in-progress' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'present': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'absent': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'late': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'in-progress': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  return (
    <DashboardLayout userRole="employee">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Attendance & Time Tracking</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Track your work hours and manage attendance records
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button className="bg-gradient-to-r from-blue-600 to-teal-600">
              <Bot className="w-4 h-4 mr-2" />
              AI Time Insights
            </Button>
            <Button variant="outline">
              <BarChart3 className="w-4 h-4 mr-2" />
              Time Reports
            </Button>
          </div>
        </div>

        {/* Quick Actions & Current Status */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Clock In/Out Card */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Clock className="w-5 h-5 mr-2" />
                Time Clock
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                  {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {currentTime.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })}
                </p>
              </div>
              
              <div className="space-y-3">
                {isCheckedIn ? (
                  <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                    <CheckCircle className="w-6 h-6 text-green-600 mx-auto mb-2" />
                    <p className="text-sm font-medium text-green-700 dark:text-green-400">Checked In</p>
                    <p className="text-xs text-green-600 dark:text-green-400">Since 9:00 AM</p>
                  </div>
                ) : (
                  <div className="text-center p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                    <Clock className="w-6 h-6 text-slate-400 mx-auto mb-2" />
                    <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Not Checked In</p>
                  </div>
                )}
                
                <div className="grid grid-cols-2 gap-2">
                  <Button 
                    variant={isCheckedIn ? "outline" : "default"}
                    className={!isCheckedIn ? "bg-gradient-to-r from-green-600 to-emerald-600" : ""}
                    onClick={handleCheckIn}
                    disabled={loading || isCheckedIn}
                  >
                    <Play className="w-4 h-4 mr-1" />
                    {loading && !isCheckedIn ? 'Checking In...' : 'Check In'}
                  </Button>
                  <Button 
                    variant={isCheckedIn ? "default" : "outline"}
                    className={isCheckedIn ? "bg-gradient-to-r from-red-600 to-pink-600" : ""}
                    onClick={handleCheckOut}
                    disabled={loading || !isCheckedIn}
                  >
                    <Square className="w-4 h-4 mr-1" />
                    {loading && isCheckedIn ? 'Checking Out...' : 'Check Out'}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Today's Summary */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                Today's Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <Coffee className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                  <p className="text-sm font-medium text-slate-900 dark:text-white">Check In</p>
                  <p className="text-lg font-bold text-blue-600">{todaySchedule.checkIn}</p>
                </div>
                <div className="text-center p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                  <LogOut className="w-6 h-6 text-orange-600 mx-auto mb-2" />
                  <p className="text-sm font-medium text-slate-900 dark:text-white">Check Out</p>
                  <p className="text-lg font-bold text-orange-600">{todaySchedule.checkOut}</p>
                </div>
                <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <Timer className="w-6 h-6 text-green-600 mx-auto mb-2" />
                  <p className="text-sm font-medium text-slate-900 dark:text-white">Hours Worked</p>
                  <p className="text-lg font-bold text-green-600">{todaySchedule.workedHours}h</p>
                </div>
                <div className="text-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                  <MapPin className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                  <p className="text-sm font-medium text-slate-900 dark:text-white">Location</p>
                  <p className="text-lg font-bold text-purple-600">Office</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Attendance Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Hours Today</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{attendanceStats.hoursToday}h</p>
                </div>
                <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Hours This Week</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{attendanceStats.hoursThisWeek}h</p>
                </div>
                <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full">
                  <Calendar className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Hours This Month</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{attendanceStats.hoursThisMonth}h</p>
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
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Attendance Rate</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{attendanceStats.attendanceRate}%</p>
                </div>
                <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-full">
                  <CheckCircle className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Attendance Records */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="today">Today</TabsTrigger>
            <TabsTrigger value="week">This Week</TabsTrigger>
            <TabsTrigger value="month">This Month</TabsTrigger>
          </TabsList>

          <TabsContent value="today" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Today's Detailed Timeline</CardTitle>
                <CardDescription>Your complete work timeline for today</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-full">
                        <Coffee className="w-4 h-4 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white">Checked In</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">Started work day</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-slate-900 dark:text-white">09:00 AM</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">On time</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                        <Pause className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white">Break Started</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">Lunch break</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-slate-900 dark:text-white">12:00 PM</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">1 hour</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-200 dark:border-slate-700">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full">
                        <Clock className="w-4 h-4 text-slate-600" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white">Currently Working</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">Active session</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-slate-900 dark:text-white">01:00 PM - Now</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">6.5 hours total</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="week" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Weekly Attendance</CardTitle>
                <CardDescription>Your attendance record for this week</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {weeklyAttendance.map((day, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className="text-center">
                          <p className="font-medium text-slate-900 dark:text-white">{day.day}</p>
                          <p className="text-sm text-slate-600 dark:text-slate-400">{day.date}</p>
                        </div>
                        <Badge className={getStatusColor(day.status)}>
                          {day.status.replace('-', ' ')}
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-6 text-sm">
                        <div className="text-center">
                          <p className="font-medium text-slate-900 dark:text-white">Check In</p>
                          <p className="text-slate-600 dark:text-slate-400">{day.checkIn}</p>
                        </div>
                        <div className="text-center">
                          <p className="font-medium text-slate-900 dark:text-white">Check Out</p>
                          <p className="text-slate-600 dark:text-slate-400">{day.checkOut}</p>
                        </div>
                        <div className="text-center">
                          <p className="font-medium text-slate-900 dark:text-white">Hours</p>
                          <p className="text-slate-600 dark:text-slate-400">{day.hours}h</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="month" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Overview</CardTitle>
                <CardDescription>Your attendance summary for this month</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-slate-900 dark:text-white">Attendance Summary</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-slate-600 dark:text-slate-400">Working Days</span>
                        <span className="font-medium text-slate-900 dark:text-white">22</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-slate-600 dark:text-slate-400">Present</span>
                        <span className="font-medium text-green-600">21</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-slate-600 dark:text-slate-400">Absent</span>
                        <span className="font-medium text-red-600">1</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-slate-600 dark:text-slate-400">Late Arrivals</span>
                        <span className="font-medium text-yellow-600">2</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="font-semibold text-slate-900 dark:text-white">Hours Summary</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-slate-600 dark:text-slate-400">Total Hours</span>
                        <span className="font-medium text-slate-900 dark:text-white">168h</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-slate-600 dark:text-slate-400">Regular Hours</span>
                        <span className="font-medium text-blue-600">160h</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-slate-600 dark:text-slate-400">Overtime</span>
                        <span className="font-medium text-orange-600">8h</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-slate-600 dark:text-slate-400">Average/Day</span>
                        <span className="font-medium text-slate-900 dark:text-white">8.0h</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold text-slate-900 dark:text-white">Performance</h4>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm text-slate-600 dark:text-slate-400">Attendance Rate</span>
                          <span className="font-medium text-slate-900 dark:text-white">96%</span>
                        </div>
                        <Progress value={96} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm text-slate-600 dark:text-slate-400">Punctuality</span>
                          <span className="font-medium text-slate-900 dark:text-white">91%</span>
                        </div>
                        <Progress value={91} className="h-2" />
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}