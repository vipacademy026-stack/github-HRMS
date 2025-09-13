'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import { 
  User, Mail, Phone, MapPin, Calendar, Briefcase, 
  GraduationCap, Award, Edit, Camera, Save, 
  Building2, Users, Star, Bot, Zap, Shield
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function HRProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    firstName: 'Emily',
    lastName: 'Rodriguez',
    email: 'emily.rodriguez@company.com',
    phone: '+1 (555) 789-0123',
    location: 'San Francisco, CA',
    department: 'Human Resources',
    position: 'HR Director',
    manager: 'Sarah Thompson',
    startDate: '2019-03-20',
    bio: 'Experienced HR leader with 12+ years in talent management, organizational development, and strategic HR initiatives. Passionate about creating inclusive workplaces and driving employee engagement through innovative HR practices.',
    skills: ['Strategic HR Planning', 'Talent Acquisition', 'Employee Relations', 'Compensation & Benefits', 'HRIS Management', 'Employment Law', 'Organizational Development', 'Change Management']
  });

  const achievements = [
    { title: 'HR Excellence Award', date: 'November 2024', icon: Star },
    { title: 'Diversity & Inclusion Champion', date: 'September 2024', icon: Award },
    { title: 'SHRM-SCP Certification', date: 'June 2024', icon: GraduationCap },
    { title: 'Employee Engagement Leader', date: 'March 2024', icon: Users }
  ];

  const performanceMetrics = {
    overall: 96,
    leadership: 98,
    strategic: 94,
    compliance: 99,
    innovation: 92
  };

  const hrStats = {
    employeesManaged: 1247,
    openPositions: 23,
    avgTimeToHire: 21,
    employeeSatisfaction: 4.6
  };

  return (
    <DashboardLayout userRole="hr">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">My Profile</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Manage your personal information and HR leadership profile
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button 
              onClick={() => setIsEditing(!isEditing)} 
              variant={isEditing ? "default" : "outline"}
              className={isEditing ? "bg-gradient-to-r from-blue-600 to-teal-600" : ""}
            >
              {isEditing ? <Save className="w-4 h-4 mr-2" /> : <Edit className="w-4 h-4 mr-2" />}
              {isEditing ? 'Save Changes' : 'Edit Profile'}
            </Button>
            <Button variant="outline">
              <Bot className="w-4 h-4 mr-2" />
              AI HR Insights
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Profile Content */}
          <div className="lg:col-span-2 space-y-8">
            <Tabs defaultValue="personal" className="space-y-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="personal">Personal Info</TabsTrigger>
                <TabsTrigger value="professional">Professional</TabsTrigger>
                <TabsTrigger value="performance">Performance</TabsTrigger>
              </TabsList>

              <TabsContent value="personal" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <User className="w-5 h-5 mr-2" />
                      Personal Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center space-x-6">
                      <div className="relative">
                        <Avatar className="w-24 h-24">
                          <AvatarImage src="" alt="Emily Rodriguez" />
                          <AvatarFallback className="bg-gradient-to-r from-blue-600 to-teal-600 text-white text-xl">
                            ER
                          </AvatarFallback>
                        </Avatar>
                        {isEditing && (
                          <button className="absolute -bottom-2 -right-2 p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors">
                            <Camera className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                      <div className="flex-1 space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="firstName">First Name</Label>
                            <Input
                              id="firstName"
                              value={profileData.firstName}
                              onChange={(e) => setProfileData(prev => ({ ...prev, firstName: e.target.value }))}
                              disabled={!isEditing}
                              className={!isEditing ? "bg-slate-50 dark:bg-slate-800" : ""}
                            />
                          </div>
                          <div>
                            <Label htmlFor="lastName">Last Name</Label>
                            <Input
                              id="lastName"
                              value={profileData.lastName}
                              onChange={(e) => setProfileData(prev => ({ ...prev, lastName: e.target.value }))}
                              disabled={!isEditing}
                              className={!isEditing ? "bg-slate-50 dark:bg-slate-800" : ""}
                            />
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="bio">Bio</Label>
                          <Textarea
                            id="bio"
                            value={profileData.bio}
                            onChange={(e) => setProfileData(prev => ({ ...prev, bio: e.target.value }))}
                            disabled={!isEditing}
                            className={`resize-none ${!isEditing ? "bg-slate-50 dark:bg-slate-800" : ""}`}
                            rows={3}
                          />
                        </div>
                      </div>
                    </div>

                    <Separator />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                          <Mail className="w-5 h-5 text-slate-400" />
                          <div className="flex-1">
                            <Label htmlFor="email">Email</Label>
                            <Input
                              id="email"
                              value={profileData.email}
                              onChange={(e) => setProfileData(prev => ({ ...prev, email: e.target.value }))}
                              disabled={!isEditing}
                              className={!isEditing ? "bg-slate-50 dark:bg-slate-800" : ""}
                            />
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Phone className="w-5 h-5 text-slate-400" />
                          <div className="flex-1">
                            <Label htmlFor="phone">Phone</Label>
                            <Input
                              id="phone"
                              value={profileData.phone}
                              onChange={(e) => setProfileData(prev => ({ ...prev, phone: e.target.value }))}
                              disabled={!isEditing}
                              className={!isEditing ? "bg-slate-50 dark:bg-slate-800" : ""}
                            />
                          </div>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                          <MapPin className="w-5 h-5 text-slate-400" />
                          <div className="flex-1">
                            <Label htmlFor="location">Location</Label>
                            <Input
                              id="location"
                              value={profileData.location}
                              onChange={(e) => setProfileData(prev => ({ ...prev, location: e.target.value }))}
                              disabled={!isEditing}
                              className={!isEditing ? "bg-slate-50 dark:bg-slate-800" : ""}
                            />
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Calendar className="w-5 h-5 text-slate-400" />
                          <div className="flex-1">
                            <Label>Start Date</Label>
                            <Input
                              value={new Date(profileData.startDate).toLocaleDateString()}
                              disabled
                              className="bg-slate-50 dark:bg-slate-800"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="professional" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Briefcase className="w-5 h-5 mr-2" />
                      Work Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="department">Department</Label>
                          <Input
                            id="department"
                            value={profileData.department}
                            disabled
                            className="bg-slate-50 dark:bg-slate-800"
                          />
                        </div>
                        <div>
                          <Label htmlFor="position">Position</Label>
                          <Input
                            id="position"
                            value={profileData.position}
                            disabled
                            className="bg-slate-50 dark:bg-slate-800"
                          />
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="manager">Reporting Manager</Label>
                          <Input
                            id="manager"
                            value={profileData.manager}
                            disabled
                            className="bg-slate-50 dark:bg-slate-800"
                          />
                        </div>
                        <div>
                          <Label>Employee ID</Label>
                          <Input
                            value="HR-2019-078"
                            disabled
                            className="bg-slate-50 dark:bg-slate-800"
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <GraduationCap className="w-5 h-5 mr-2" />
                      Skills & Expertise
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {profileData.skills.map((skill, index) => (
                        <Badge 
                          key={index} 
                          variant="secondary" 
                          className="text-sm py-1 px-3 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300"
                        >
                          {skill}
                        </Badge>
                      ))}
                      {isEditing && (
                        <Button variant="outline" size="sm" className="text-xs">
                          + Add Skill
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="performance" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Star className="w-5 h-5 mr-2" />
                      HR Leadership Performance
                    </CardTitle>
                    <CardDescription>Your current performance metrics and HR leadership ratings</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {Object.entries(performanceMetrics).map(([metric, score]) => (
                      <div key={metric} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <Label className="capitalize font-medium">{metric.replace(/([A-Z])/g, ' $1').trim()}</Label>
                          <span className="text-sm font-bold text-slate-900 dark:text-white">{score}%</span>
                        </div>
                        <Progress value={score} className="h-3" />
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Award className="w-5 h-5 mr-2" />
                      Recent Achievements
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {achievements.map((achievement, index) => (
                      <div key={index} className="flex items-center space-x-4 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                        <div className="p-2 bg-yellow-100 dark:bg-yellow-900/30 rounded-full">
                          <achievement.icon className="w-5 h-5 text-yellow-600" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-slate-900 dark:text-white">{achievement.title}</p>
                          <p className="text-sm text-slate-600 dark:text-slate-400">{achievement.date}</p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* HR Leadership Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">HR Leadership</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Employees Managed</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{hrStats.employeesManaged.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Open Positions</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{hrStats.openPositions}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Avg Time to Hire</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{hrStats.avgTimeToHire} days</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Employee Satisfaction</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{hrStats.employeeSatisfaction}/5.0</span>
                </div>
              </CardContent>
            </Card>

            {/* AI HR Insights */}
            <Card className="border-2 border-purple-200 dark:border-purple-800 bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-950/50 dark:to-indigo-950/50">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center text-lg">
                  <Bot className="w-5 h-5 mr-2 text-purple-600" />
                  AI HR Insights
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-3 bg-white/60 dark:bg-slate-800/60 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Zap className="w-4 h-4 text-yellow-600" />
                    <p className="text-sm font-medium text-slate-900 dark:text-white">HR Excellence</p>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Your employee satisfaction scores have improved 22% this year. Consider expanding wellness programs.
                  </p>
                </div>
                <div className="p-3 bg-white/60 dark:bg-slate-800/60 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Shield className="w-4 h-4 text-blue-600" />
                    <p className="text-sm font-medium text-slate-900 dark:text-white">Compliance Focus</p>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Advanced employment law training could enhance your strategic HR impact by 30%.
                  </p>
                </div>
                <Button size="sm" variant="outline" className="w-full">
                  Get HR Strategy Report
                </Button>
              </CardContent>
            </Card>

            {/* Organization Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <Building2 className="w-5 h-5 mr-2" />
                  Organization
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-center p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                  <Avatar className="w-10 h-10 mx-auto mb-2">
                    <AvatarFallback className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                      ST
                    </AvatarFallback>
                  </Avatar>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">Sarah Thompson</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Chief People Officer</p>
                </div>
                <div className="text-center">
                  <div className="w-px h-4 bg-slate-300 dark:bg-slate-600 mx-auto"></div>
                </div>
                <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border-2 border-blue-200 dark:border-blue-800">
                  <Avatar className="w-10 h-10 mx-auto mb-2">
                    <AvatarFallback className="bg-gradient-to-r from-blue-600 to-teal-600 text-white">
                      ER
                    </AvatarFallback>
                  </Avatar>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">Emily Rodriguez</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">HR Director</p>
                </div>
                <div className="text-center">
                  <div className="w-px h-4 bg-slate-300 dark:bg-slate-600 mx-auto"></div>
                </div>
                <div className="text-center p-2 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                  <p className="text-xs text-slate-600 dark:text-slate-400">HR Team (8 members)</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}