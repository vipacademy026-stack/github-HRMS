'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { 
  Calendar as CalendarIcon, Users, Clock, MapPin, 
  Video, Phone, MessageSquare, Plus, Search, Filter,
  Eye, Edit, CheckCircle, XCircle, AlertCircle,
  Bot, BarChart3, Star, FileText
} from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

export default function InterviewsPage() {
  const [activeTab, setActiveTab] = useState('scheduled');
  const [selectedDate, setSelectedDate] = useState<Date>();

  const interviews = [
    {
      id: 1,
      candidate: 'Alex Johnson',
      position: 'Senior Full Stack Developer',
      type: 'Technical Interview',
      date: '2024-12-18',
      time: '2:00 PM',
      duration: 60,
      interviewer: 'Michael Chen',
      interviewerRole: 'Engineering Manager',
      location: 'Conference Room A',
      mode: 'in-person',
      status: 'scheduled',
      round: 2,
      totalRounds: 3,
      candidateAvatar: 'AJ',
      interviewerAvatar: 'MC'
    },
    {
      id: 2,
      candidate: 'Sarah Chen',
      position: 'Product Manager',
      type: 'Behavioral Interview',
      date: '2024-12-19',
      time: '10:30 AM',
      duration: 45,
      interviewer: 'Emily Rodriguez',
      interviewerRole: 'HR Director',
      location: 'Virtual - Zoom',
      mode: 'virtual',
      status: 'scheduled',
      round: 1,
      totalRounds: 3,
      candidateAvatar: 'SC',
      interviewerAvatar: 'ER'
    },
    {
      id: 3,
      candidate: 'Michael Rodriguez',
      position: 'Senior Full Stack Developer',
      type: 'System Design',
      date: '2024-12-17',
      time: '3:00 PM',
      duration: 90,
      interviewer: 'Sarah Thompson',
      interviewerRole: 'VP Engineering',
      location: 'Conference Room B',
      mode: 'in-person',
      status: 'completed',
      round: 3,
      totalRounds: 3,
      candidateAvatar: 'MR',
      interviewerAvatar: 'ST',
      feedback: 'Strong technical skills, excellent problem-solving approach'
    },
    {
      id: 4,
      candidate: 'Emily Wang',
      position: 'UX Designer',
      type: 'Portfolio Review',
      date: '2024-12-20',
      time: '11:00 AM',
      duration: 60,
      interviewer: 'Lisa Wang',
      interviewerRole: 'Design Director',
      location: 'Virtual - Teams',
      mode: 'virtual',
      status: 'scheduled',
      round: 2,
      totalRounds: 2,
      candidateAvatar: 'EW',
      interviewerAvatar: 'LW'
    }
  ];

  const interviewStats = {
    totalScheduled: 15,
    todayInterviews: 3,
    thisWeekInterviews: 12,
    avgDuration: 65,
    completionRate: 94
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'completed': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'cancelled': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'rescheduled': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getModeIcon = (mode: string) => {
    switch (mode) {
      case 'virtual': return <Video className="w-4 h-4" />;
      case 'phone': return <Phone className="w-4 h-4" />;
      default: return <MapPin className="w-4 h-4" />;
    }
  };

  const filteredInterviews = interviews.filter(interview => {
    if (activeTab === 'scheduled') return interview.status === 'scheduled';
    if (activeTab === 'completed') return interview.status === 'completed';
    if (activeTab === 'today') return new Date(interview.date).toDateString() === new Date().toDateString();
    return true;
  });

  return (
    <DashboardLayout userRole="hr">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Interview Management</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Schedule, manage, and track all candidate interviews
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button className="bg-gradient-to-r from-blue-600 to-teal-600">
              <Plus className="w-4 h-4 mr-2" />
              Schedule Interview
            </Button>
            <Button variant="outline">
              <Bot className="w-4 h-4 mr-2" />
              AI Interview Assistant
            </Button>
          </div>
        </div>

        {/* Interview Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Scheduled</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{interviewStats.totalScheduled}</p>
                </div>
                <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
                  <CalendarIcon className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Today</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{interviewStats.todayInterviews}</p>
                </div>
                <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full">
                  <Clock className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">This Week</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{interviewStats.thisWeekInterviews}</p>
                </div>
                <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Avg Duration</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{interviewStats.avgDuration}m</p>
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
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Completion Rate</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{interviewStats.completionRate}%</p>
                </div>
                <div className="p-3 bg-teal-100 dark:bg-teal-900/20 rounded-full">
                  <CheckCircle className="w-6 h-6 text-teal-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
            <TabsTrigger value="today">Today</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
            <TabsTrigger value="calendar">Calendar View</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                  <CardTitle className="text-xl capitalize">{activeTab} Interviews</CardTitle>
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <Input placeholder="Search interviews..." className="pl-10 w-64" />
                    </div>
                    <Select>
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="Filter by type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        <SelectItem value="technical">Technical</SelectItem>
                        <SelectItem value="behavioral">Behavioral</SelectItem>
                        <SelectItem value="final">Final Round</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" />
                      More Filters
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {filteredInterviews.map((interview) => (
                  <div key={interview.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start space-x-4">
                        <Avatar className="w-12 h-12">
                          <AvatarImage src="" alt={interview.candidate} />
                          <AvatarFallback className="bg-gradient-to-r from-blue-600 to-teal-600 text-white">
                            {interview.candidateAvatar}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{interview.candidate}</h3>
                            <Badge className={getStatusColor(interview.status)}>
                              {interview.status.charAt(0).toUpperCase() + interview.status.slice(1)}
                            </Badge>
                          </div>
                          <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">{interview.position}</p>
                          <div className="flex items-center space-x-4 text-sm text-slate-500 dark:text-slate-500">
                            <span className="flex items-center space-x-1">
                              <CalendarIcon className="w-3 h-3" />
                              <span>{new Date(interview.date).toLocaleDateString()} at {interview.time}</span>
                            </span>
                            <span className="flex items-center space-x-1">
                              <Clock className="w-3 h-3" />
                              <span>{interview.duration} min</span>
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant="outline" className="mb-2">
                          Round {interview.round}/{interview.totalRounds}
                        </Badge>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{interview.type}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Users className="w-4 h-4 text-slate-400" />
                          <span className="text-sm text-slate-700 dark:text-slate-300">Interviewer:</span>
                          <span className="text-sm text-slate-600 dark:text-slate-400">{interview.interviewer}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          {getModeIcon(interview.mode)}
                          <span className="text-sm text-slate-700 dark:text-slate-300">Location:</span>
                          <span className="text-sm text-slate-600 dark:text-slate-400">{interview.location}</span>
                        </div>
                      </div>
                      {interview.feedback && (
                        <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                          <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Feedback:</p>
                          <p className="text-sm text-slate-600 dark:text-slate-400">{interview.feedback}</p>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-700">
                      <div className="flex items-center space-x-2">
                        <Avatar className="w-6 h-6">
                          <AvatarFallback className="bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs">
                            {interview.interviewerAvatar}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm text-slate-600 dark:text-slate-400">{interview.interviewerRole}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-1" />
                          Details
                        </Button>
                        {interview.status === 'scheduled' && (
                          <>
                            <Button variant="outline" size="sm">
                              <MessageSquare className="w-4 h-4 mr-1" />
                              Message
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="w-4 h-4 mr-1" />
                              Reschedule
                            </Button>
                          </>
                        )}
                        {interview.status === 'completed' && (
                          <Button variant="outline" size="sm">
                            <FileText className="w-4 h-4 mr-1" />
                            Feedback
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                {filteredInterviews.length === 0 && (
                  <div className="text-center py-12">
                    <CalendarIcon className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">No interviews found</h3>
                    <p className="text-slate-600 dark:text-slate-400">
                      {activeTab === 'today' ? 'No interviews scheduled for today' : `No ${activeTab} interviews`}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="calendar" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Interview Calendar</CardTitle>
                <CardDescription>Visual calendar view of all scheduled interviews</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <CalendarIcon className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Calendar View</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-4">
                    Interactive calendar view for interview scheduling coming soon.
                  </p>
                  <Button variant="outline">
                    <CalendarIcon className="w-4 h-4 mr-2" />
                    View in Calendar App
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