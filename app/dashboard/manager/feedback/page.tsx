'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { 
  MessageSquare, 
  Star, 
  TrendingUp, 
  Users, 
  Calendar,
  Eye,
  Edit,
  Send,
  Award,
  Target,
  Clock
} from 'lucide-react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';

export default function ManagerFeedbackPage() {
  const [activeTab, setActiveTab] = useState('overview');

  const feedbackStats = {
    totalFeedback: 47,
    pendingReviews: 8,
    avgRating: 4.2,
    responseRate: 92
  };

  const teamFeedback = [
    {
      id: 1,
      employee: {
        name: 'Sarah Chen',
        role: 'Senior Developer',
        avatar: '/avatars/sarah.jpg',
        initials: 'SC'
      },
      lastFeedback: '2024-01-15',
      rating: 4.5,
      status: 'completed',
      categories: ['Technical Skills', 'Communication', 'Leadership'],
      nextReview: '2024-04-15'
    },
    {
      id: 2,
      employee: {
        name: 'Mike Johnson',
        role: 'Product Designer',
        avatar: '/avatars/mike.jpg',
        initials: 'MJ'
      },
      lastFeedback: '2024-01-10',
      rating: 4.2,
      status: 'pending',
      categories: ['Creativity', 'Collaboration', 'Problem Solving'],
      nextReview: '2024-04-10'
    },
    {
      id: 3,
      employee: {
        name: 'Emily Rodriguez',
        role: 'Marketing Specialist',
        avatar: '/avatars/emily.jpg',
        initials: 'ER'
      },
      lastFeedback: '2024-01-08',
      rating: 4.7,
      status: 'completed',
      categories: ['Strategy', 'Communication', 'Analytics'],
      nextReview: '2024-04-08'
    }
  ];

  const pendingFeedback = [
    {
      id: 1,
      employee: 'Alex Thompson',
      type: '360° Review',
      dueDate: '2024-01-25',
      priority: 'high',
      progress: 60
    },
    {
      id: 2,
      employee: 'Lisa Wang',
      type: 'Quarterly Check-in',
      dueDate: '2024-01-28',
      priority: 'medium',
      progress: 30
    },
    {
      id: 3,
      employee: 'David Kim',
      type: 'Project Feedback',
      dueDate: '2024-01-30',
      priority: 'low',
      progress: 80
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Team Feedback</h1>
          <p className="text-muted-foreground">
            Manage feedback, reviews, and recognition for your team members
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Feedback</CardTitle>
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{feedbackStats.totalFeedback}</div>
              <p className="text-xs text-muted-foreground">
                +12% from last month
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Reviews</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{feedbackStats.pendingReviews}</div>
              <p className="text-xs text-muted-foreground">
                Due this week
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
              <Star className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{feedbackStats.avgRating}</div>
              <p className="text-xs text-muted-foreground">
                +0.3 from last quarter
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Response Rate</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{feedbackStats.responseRate}%</div>
              <p className="text-xs text-muted-foreground">
                +5% from last month
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">Team Overview</TabsTrigger>
            <TabsTrigger value="pending">Pending Reviews</TabsTrigger>
            <TabsTrigger value="recognition">Recognition</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Team Feedback Overview</CardTitle>
                <CardDescription>
                  Review feedback status and performance ratings for your team members
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {teamFeedback.map((member) => (
                    <div key={member.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <Avatar>
                          <AvatarImage src={member.employee.avatar} />
                          <AvatarFallback>{member.employee.initials}</AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-semibold">{member.employee.name}</h4>
                          <p className="text-sm text-muted-foreground">{member.employee.role}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="text-center">
                          <div className="flex items-center space-x-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="font-semibold">{member.rating}</span>
                          </div>
                          <p className="text-xs text-muted-foreground">Rating</p>
                        </div>
                        
                        <Badge className={getStatusColor(member.status)}>
                          {member.status}
                        </Badge>
                        
                        <div className="text-right">
                          <p className="text-sm font-medium">Next Review</p>
                          <p className="text-xs text-muted-foreground">{member.nextReview}</p>
                        </div>
                        
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4 mr-1" />
                            Review
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="pending" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Pending Reviews</CardTitle>
                <CardDescription>
                  Complete pending feedback and reviews for your team
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingFeedback.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold">{item.employee}</h4>
                          <Badge className={getPriorityColor(item.priority)}>
                            {item.priority} priority
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{item.type}</p>
                        <div className="flex items-center space-x-4">
                          <div className="flex-1">
                            <div className="flex items-center justify-between text-sm mb-1">
                              <span>Progress</span>
                              <span>{item.progress}%</span>
                            </div>
                            <Progress value={item.progress} className="h-2" />
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium">Due Date</p>
                            <p className="text-xs text-muted-foreground">{item.dueDate}</p>
                          </div>
                        </div>
                      </div>
                      <div className="ml-4">
                        <Button>
                          <Edit className="h-4 w-4 mr-1" />
                          Continue
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="recognition" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Team Recognition</CardTitle>
                <CardDescription>
                  Send recognition and appreciation to your team members
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border">
                    <div className="flex items-center space-x-4">
                      <Award className="h-8 w-8 text-indigo-600" />
                      <div>
                        <h4 className="font-semibold">Quick Recognition</h4>
                        <p className="text-sm text-muted-foreground">
                          Send instant appreciation to team members
                        </p>
                      </div>
                    </div>
                    <Button>
                      <Send className="h-4 w-4 mr-1" />
                      Send Recognition
                    </Button>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Recent Recognition</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex items-center space-x-3">
                            <Award className="h-5 w-5 text-yellow-500" />
                            <div>
                              <p className="font-medium">Sarah Chen</p>
                              <p className="text-sm text-muted-foreground">Outstanding Performance</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-3">
                            <Target className="h-5 w-5 text-green-500" />
                            <div>
                              <p className="font-medium">Mike Johnson</p>
                              <p className="text-sm text-muted-foreground">Goal Achievement</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-3">
                            <Users className="h-5 w-5 text-blue-500" />
                            <div>
                              <p className="font-medium">Emily Rodriguez</p>
                              <p className="text-sm text-muted-foreground">Team Collaboration</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Recognition Stats</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex justify-between">
                            <span className="text-sm">This Month</span>
                            <span className="font-semibold">15 recognitions</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm">Team Engagement</span>
                            <span className="font-semibold">94%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm">Top Category</span>
                            <span className="font-semibold">Performance</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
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