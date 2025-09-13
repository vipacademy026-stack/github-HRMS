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
  Briefcase, Users, Calendar, Search, Plus, 
  Eye, Edit, MapPin, Clock, Star, Bot,
  Filter, Download, MessageSquare, Phone,
  Mail, FileText, TrendingUp, AlertCircle
} from 'lucide-react';

export default function RecruitmentPage() {
  const [activeTab, setActiveTab] = useState('jobs');

  const jobPostings = [
    {
      id: 1,
      title: 'Senior Full Stack Developer',
      department: 'Engineering',
      type: 'Full-time',
      location: 'San Francisco, CA',
      salary: '$120K - $150K',
      posted: '3 days ago',
      applications: 156,
      status: 'active',
      urgency: 'high'
    },
    {
      id: 2,
      title: 'Product Manager',
      department: 'Product',
      type: 'Full-time',
      location: 'Remote',
      salary: '$100K - $130K',
      posted: '1 week ago',
      applications: 89,
      status: 'active',
      urgency: 'medium'
    },
    {
      id: 3,
      title: 'UX Designer',
      department: 'Design',
      type: 'Contract',
      location: 'New York, NY',
      salary: '$80K - $95K',
      posted: '5 days ago',
      applications: 67,
      status: 'active',
      urgency: 'low'
    }
  ];

  const candidates = [
    {
      id: 1,
      name: 'Alex Johnson',
      position: 'Senior Full Stack Developer',
      experience: '6 years',
      skills: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
      status: 'interview',
      stage: 'Technical Interview',
      match: 92,
      location: 'San Francisco, CA',
      appliedDate: '2024-12-10'
    },
    {
      id: 2,
      name: 'Sarah Chen',
      position: 'Product Manager',
      experience: '8 years',
      skills: ['Product Strategy', 'Agile', 'Analytics', 'Leadership'],
      status: 'review',
      stage: 'Resume Review',
      match: 88,
      location: 'Seattle, WA',
      appliedDate: '2024-12-08'
    },
    {
      id: 3,
      name: 'Michael Rodriguez',
      position: 'Senior Full Stack Developer',
      experience: '5 years',
      skills: ['Vue.js', 'Python', 'Docker', 'GCP'],
      status: 'screening',
      stage: 'Phone Screening',
      match: 85,
      location: 'Austin, TX',
      appliedDate: '2024-12-07'
    }
  ];

  const interviews = [
    {
      id: 1,
      candidate: 'Alex Johnson',
      position: 'Senior Full Stack Developer',
      type: 'Technical Interview',
      date: '2024-12-18',
      time: '2:00 PM',
      interviewer: 'Michael Chen',
      status: 'scheduled'
    },
    {
      id: 2,
      candidate: 'Lisa Wang',
      position: 'UX Designer',
      type: 'Portfolio Review',
      date: '2024-12-19',
      time: '10:30 AM',
      interviewer: 'Emily Rodriguez',
      status: 'scheduled'
    },
    {
      id: 3,
      candidate: 'David Kumar',
      position: 'Product Manager',
      type: 'Final Round',
      date: '2024-12-17',
      time: '3:00 PM',
      interviewer: 'Sarah Thompson',
      status: 'completed'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'paused': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'closed': return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
      case 'interview': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'review': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400';
      case 'screening': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400';
      case 'scheduled': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'completed': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'high': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  return (
    <DashboardLayout userRole="hr">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Recruitment Center</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Manage job postings, candidates, and hiring pipeline
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button className="bg-gradient-to-r from-blue-600 to-teal-600">
              <Plus className="w-4 h-4 mr-2" />
              New Job Posting
            </Button>
            <Button variant="outline">
              <Bot className="w-4 h-4 mr-2" />
              AI Recruiting Tools
            </Button>
          </div>
        </div>

        {/* Recruitment Overview Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Active Jobs</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">23</p>
                  <p className="text-sm text-green-600 mt-1">+3 this week</p>
                </div>
                <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
                  <Briefcase className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Applications</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">892</p>
                  <p className="text-sm text-green-600 mt-1">+15% vs last month</p>
                </div>
                <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Interviews Scheduled</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">18</p>
                  <p className="text-sm text-orange-600 mt-1">This week</p>
                </div>
                <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-full">
                  <Calendar className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Avg. Time to Hire</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">21d</p>
                  <p className="text-sm text-green-600 mt-1">-3 days improvement</p>
                </div>
                <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full">
                  <TrendingUp className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="jobs">Job Postings</TabsTrigger>
            <TabsTrigger value="candidates">Candidates</TabsTrigger>
            <TabsTrigger value="interviews">Interviews</TabsTrigger>
          </TabsList>

          {/* Job Postings Tab */}
          <TabsContent value="jobs" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                  <CardTitle className="text-xl">Job Postings</CardTitle>
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <Input placeholder="Search jobs..." className="pl-10 w-64" />
                    </div>
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" />
                      Filter
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {jobPostings.map((job) => (
                  <div key={job.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{job.title}</h3>
                          <Badge className={getStatusColor(job.status)}>{job.status}</Badge>
                          <Badge className={getUrgencyColor(job.urgency)}>{job.urgency} priority</Badge>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-slate-600 dark:text-slate-400">
                          <span className="flex items-center space-x-1">
                            <Briefcase className="w-4 h-4" />
                            <span>{job.department}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <MapPin className="w-4 h-4" />
                            <span>{job.location}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Clock className="w-4 h-4" />
                            <span>{job.type}</span>
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-semibold text-slate-900 dark:text-white">{job.salary}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{job.applications} applications</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-slate-500 dark:text-slate-400">Posted {job.posted}</p>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-1" />
                          View
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="w-4 h-4 mr-1" />
                          Edit
                        </Button>
                        <Button variant="outline" size="sm">
                          <Users className="w-4 h-4 mr-1" />
                          Candidates
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Candidates Tab */}
          <TabsContent value="candidates" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                  <CardTitle className="text-xl">Candidate Pipeline</CardTitle>
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <Input placeholder="Search candidates..." className="pl-10 w-64" />
                    </div>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Export
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {candidates.map((candidate) => (
                  <div key={candidate.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start space-x-4">
                        <Avatar className="w-12 h-12">
                          <AvatarImage src="" alt={candidate.name} />
                          <AvatarFallback className="bg-gradient-to-r from-blue-600 to-teal-600 text-white">
                            {candidate.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{candidate.name}</h3>
                          <p className="text-sm text-slate-600 dark:text-slate-400">{candidate.position}</p>
                          <div className="flex items-center space-x-4 text-sm text-slate-500 dark:text-slate-500 mt-1">
                            <span>{candidate.experience} experience</span>
                            <span className="flex items-center space-x-1">
                              <MapPin className="w-3 h-3" />
                              <span>{candidate.location}</span>
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-2 mb-2">
                          <Star className="w-4 h-4 text-yellow-500" />
                          <span className="font-semibold text-slate-900 dark:text-white">{candidate.match}% match</span>
                        </div>
                        <Badge className={getStatusColor(candidate.status)}>{candidate.stage}</Badge>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-2">
                        {candidate.skills.map((skill, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          Applied on {new Date(candidate.appliedDate).toLocaleDateString()}
                        </p>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm">
                            <FileText className="w-4 h-4 mr-1" />
                            Resume
                          </Button>
                          <Button variant="outline" size="sm">
                            <MessageSquare className="w-4 h-4 mr-1" />
                            Message
                          </Button>
                          <Button variant="outline" size="sm">
                            <Calendar className="w-4 h-4 mr-1" />
                            Schedule
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Interviews Tab */}
          <TabsContent value="interviews" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Interview Schedule</CardTitle>
                <CardDescription>Upcoming and completed interviews</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {interviews.map((interview) => (
                  <div key={interview.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{interview.candidate}</h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{interview.position}</p>
                      </div>
                      <Badge className={getStatusColor(interview.status)}>{interview.status}</Badge>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div>
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Interview Type</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{interview.type}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Date & Time</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          {new Date(interview.date).toLocaleDateString()} at {interview.time}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Interviewer</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{interview.interviewer}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-end space-x-2">
                      {interview.status === 'scheduled' && (
                        <>
                          <Button variant="outline" size="sm">
                            <MessageSquare className="w-4 h-4 mr-1" />
                            Message
                          </Button>
                          <Button variant="outline" size="sm">
                            <Phone className="w-4 h-4 mr-1" />
                            Call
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
                          View Notes
                        </Button>
                      )}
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