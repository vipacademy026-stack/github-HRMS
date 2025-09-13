'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Users, Calendar, Target, MessageSquare, BarChart3, 
  Clock, MapPin, Phone, Mail, Star, TrendingUp, 
  Award, AlertCircle, CheckCircle, Plus, Filter,
  Search, MoreVertical, UserPlus, Settings
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { toast } from 'sonner';

const teamMembers = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Senior Software Engineer',
    avatar: 'SJ',
    status: 'online',
    location: 'San Francisco, CA',
    email: 'sarah.johnson@company.com',
    phone: '+1 (555) 123-4567',
    performance: 92,
    goals: { completed: 8, total: 10 },
    attendance: 98,
    lastActive: '2 minutes ago',
    projects: ['Project Alpha', 'Mobile App'],
    skills: ['React', 'Node.js', 'TypeScript'],
    joinDate: '2022-03-15'
  },
  {
    id: 2,
    name: 'Alex Chen',
    role: 'Frontend Developer',
    avatar: 'AC',
    status: 'away',
    location: 'Remote - Seattle, WA',
    email: 'alex.chen@company.com',
    phone: '+1 (555) 234-5678',
    performance: 88,
    goals: { completed: 6, total: 8 },
    attendance: 95,
    lastActive: '1 hour ago',
    projects: ['UI Redesign', 'Component Library'],
    skills: ['Vue.js', 'CSS', 'Figma'],
    joinDate: '2023-01-20'
  },
  {
    id: 3,
    name: 'Maria Rodriguez',
    role: 'Backend Developer',
    avatar: 'MR',
    status: 'online',
    location: 'Austin, TX',
    email: 'maria.rodriguez@company.com',
    phone: '+1 (555) 345-6789',
    performance: 95,
    goals: { completed: 9, total: 10 },
    attendance: 99,
    lastActive: 'Active now',
    projects: ['API Gateway', 'Database Migration'],
    skills: ['Python', 'PostgreSQL', 'Docker'],
    joinDate: '2021-11-08'
  },
  {
    id: 4,
    name: 'David Kim',
    role: 'DevOps Engineer',
    avatar: 'DK',
    status: 'offline',
    location: 'New York, NY',
    email: 'david.kim@company.com',
    phone: '+1 (555) 456-7890',
    performance: 90,
    goals: { completed: 7, total: 9 },
    attendance: 97,
    lastActive: '3 hours ago',
    projects: ['CI/CD Pipeline', 'Infrastructure'],
    skills: ['AWS', 'Kubernetes', 'Terraform'],
    joinDate: '2022-07-12'
  },
  {
    id: 5,
    name: 'Emily Zhang',
    role: 'QA Engineer',
    avatar: 'EZ',
    status: 'online',
    location: 'Remote - Portland, OR',
    email: 'emily.zhang@company.com',
    phone: '+1 (555) 567-8901',
    performance: 87,
    goals: { completed: 5, total: 7 },
    attendance: 96,
    lastActive: '15 minutes ago',
    projects: ['Test Automation', 'Quality Metrics'],
    skills: ['Selenium', 'Jest', 'Cypress'],
    joinDate: '2023-02-28'
  }
];

const upcomingEvents = [
  { id: 1, title: 'Team Standup', time: '9:00 AM', type: 'meeting' },
  { id: 2, title: 'Sprint Planning', time: '2:00 PM', type: 'planning' },
  { id: 3, title: 'Sarah - Performance Review', time: '4:00 PM', type: 'review' },
  { id: 4, title: 'Team Retrospective', time: 'Tomorrow 10:00 AM', type: 'meeting' }
];

export default function MyTeamPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMember, setSelectedMember] = useState<typeof teamMembers[0] | null>(null);
  const router = useRouter();

  const filteredMembers = teamMembers.filter(member =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'away': return 'bg-yellow-500';
      case 'offline': return 'bg-gray-400';
      default: return 'bg-gray-400';
    }
  };

  const teamStats = {
    totalMembers: teamMembers.length,
    onlineMembers: teamMembers.filter(m => m.status === 'online').length,
    avgPerformance: Math.round(teamMembers.reduce((acc, m) => acc + m.performance, 0) / teamMembers.length),
    avgAttendance: Math.round(teamMembers.reduce((acc, m) => acc + m.attendance, 0) / teamMembers.length)
  };

  const handleAddMember = () => {
    toast.info('Add team member functionality coming soon');
  };

  const handleTeamSettings = () => {
    toast.info('Team settings panel coming soon');
  };

  const handleSendMessage = (memberName: string) => {
    toast.success(`Message sent to ${memberName}`);
  };

  const handleSchedule1on1 = (memberName: string) => {
    toast.success(`1:1 meeting scheduled with ${memberName} for next Tuesday at 2:00 PM`);
  };

  const handleViewGoals = (memberName: string) => {
    router.push('/dashboard/manager/goals');
  };

  const handlePerformanceReview = (memberName: string) => {
    router.push('/dashboard/manager/performance');
  };

  const handleScheduleTeamMeeting = () => {
    toast.success('Team meeting scheduled for tomorrow at 10:00 AM');
  };

  const handleSendTeamUpdate = () => {
    toast.success('Team update sent to all members');
  };

  const handleSetTeamGoals = () => {
    router.push('/dashboard/manager/goals');
  };

  const handleRecognizeAchievement = () => {
    toast.success('Recognition sent to team member');
  };

  return (
    <DashboardLayout userRole="manager">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">My Team</h1>
            <p className="text-slate-600 dark:text-slate-400">Manage and monitor your direct reports</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" onClick={handleAddMember}>
              <UserPlus className="w-4 h-4 mr-2" />
              Add Member
            </Button>
            <Button size="sm" onClick={handleTeamSettings}>
              <Settings className="w-4 h-4 mr-2" />
              Team Settings
            </Button>
          </div>
        </div>

        {/* Team Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Members</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{teamStats.totalMembers}</p>
                </div>
                <Users className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Online Now</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{teamStats.onlineMembers}</p>
                </div>
                <div className="w-8 h-8 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Avg Performance</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{teamStats.avgPerformance}%</p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Avg Attendance</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{teamStats.avgAttendance}%</p>
                </div>
                <Clock className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Team Members */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Team Members</CardTitle>
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <Input
                        placeholder="Search team members..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-64 pl-10"
                      />
                    </div>
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredMembers.map((member) => (
                    <div
                      key={member.id}
                      className="flex items-center justify-between p-4 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer transition-colors"
                      onClick={() => setSelectedMember(member)}
                    >
                      <div className="flex items-center space-x-4">
                        <div className="relative">
                          <Avatar className="w-12 h-12">
                            <AvatarImage src="" alt={member.name} />
                            <AvatarFallback className="bg-gradient-to-r from-blue-600 to-teal-600 text-white">
                              {member.avatar}
                            </AvatarFallback>
                          </Avatar>
                          <div className={`absolute -bottom-1 -right-1 w-4 h-4 ${getStatusColor(member.status)} rounded-full border-2 border-white dark:border-slate-800`}></div>
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-900 dark:text-white">{member.name}</h3>
                          <p className="text-sm text-slate-600 dark:text-slate-400">{member.role}</p>
                          <div className="flex items-center mt-1 text-xs text-slate-500 dark:text-slate-400">
                            <MapPin className="w-3 h-3 mr-1" />
                            {member.location}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <div className="flex items-center space-x-2">
                            <Badge variant={member.performance >= 90 ? "default" : member.performance >= 80 ? "secondary" : "destructive"}>
                              {member.performance}% Performance
                            </Badge>
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                            Goals: {member.goals.completed}/{member.goals.total}
                          </p>
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleSendMessage(member.name)}>
                              <MessageSquare className="w-4 h-4 mr-2" />
                              Send Message
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleSchedule1on1(member.name)}>
                              <Calendar className="w-4 h-4 mr-2" />
                              Schedule 1:1
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleViewGoals(member.name)}>
                              <Target className="w-4 h-4 mr-2" />
                              View Goals
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handlePerformanceReview(member.name)}>
                              <BarChart3 className="w-4 h-4 mr-2" />
                              Performance Review
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Events */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="w-5 h-5 mr-2" />
                  Upcoming Events
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {upcomingEvents.map((event) => (
                    <div key={event.id} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                      <div>
                        <p className="font-medium text-sm text-slate-900 dark:text-white">{event.title}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{event.time}</p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {event.type}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Team Performance */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2" />
                  Team Performance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-600 dark:text-slate-400">Overall Performance</span>
                      <span className="font-medium">{teamStats.avgPerformance}%</span>
                    </div>
                    <Progress value={teamStats.avgPerformance} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-600 dark:text-slate-400">Goal Completion</span>
                      <span className="font-medium">78%</span>
                    </div>
                    <Progress value={78} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-600 dark:text-slate-400">Team Satisfaction</span>
                      <span className="font-medium">85%</span>
                    </div>
                    <Progress value={85} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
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
                    onClick={handleSendTeamUpdate}
                  >
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Send Team Update
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full justify-start" 
                    size="sm"
                    onClick={handleSetTeamGoals}
                  >
                    <Target className="w-4 h-4 mr-2" />
                    Set Team Goals
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full justify-start" 
                    size="sm"
                    onClick={handleRecognizeAchievement}
                  >
                    <Award className="w-4 h-4 mr-2" />
                    Recognize Achievement
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Member Detail Modal */}
        {selectedMember && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Avatar className="w-16 h-16">
                      <AvatarImage src="" alt={selectedMember.name} />
                      <AvatarFallback className="bg-gradient-to-r from-blue-600 to-teal-600 text-white text-lg">
                        {selectedMember.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle>{selectedMember.name}</CardTitle>
                      <CardDescription>{selectedMember.role}</CardDescription>
                      <Badge variant="outline" className="mt-1">
                        {selectedMember.status}
                      </Badge>
                    </div>
                  </div>
                  <Button variant="ghost" onClick={() => setSelectedMember(null)}>
                    ×
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="overview" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="performance">Performance</TabsTrigger>
                    <TabsTrigger value="projects">Projects</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="overview" className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Email</p>
                        <p className="text-sm">{selectedMember.email}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Phone</p>
                        <p className="text-sm">{selectedMember.phone}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Location</p>
                        <p className="text-sm">{selectedMember.location}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Join Date</p>
                        <p className="text-sm">{new Date(selectedMember.joinDate).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">Skills</p>
                      <div className="flex flex-wrap gap-2">
                        {selectedMember.skills.map((skill) => (
                          <Badge key={skill} variant="secondary">{skill}</Badge>
                        ))}
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="performance" className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Performance Score</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <Progress value={selectedMember.performance} className="flex-1" />
                          <span className="text-sm font-medium">{selectedMember.performance}%</span>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Attendance Rate</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <Progress value={selectedMember.attendance} className="flex-1" />
                          <span className="text-sm font-medium">{selectedMember.attendance}%</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Goal Progress</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <Progress value={(selectedMember.goals.completed / selectedMember.goals.total) * 100} className="flex-1" />
                        <span className="text-sm font-medium">{selectedMember.goals.completed}/{selectedMember.goals.total}</span>
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="projects" className="space-y-4">
                    <div>
                      <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">Current Projects</p>
                      <div className="space-y-2">
                        {selectedMember.projects.map((project) => (
                          <div key={project} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                            <span className="text-sm font-medium">{project}</span>
                            <Badge variant="outline">Active</Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}