'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  MessageSquare, Star, ThumbsUp, Send, Plus, 
  Eye, Calendar, Users, TrendingUp, Bot,
  Award, Target, Lightbulb, Heart, Zap
} from 'lucide-react';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';

export default function FeedbackPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('received');
  const [showGiveFeedbackDialog, setShowGiveFeedbackDialog] = useState(false);
  const [newFeedback, setNewFeedback] = useState({
    recipient: '',
    type: '',
    message: '',
    rating: 0
  });

  const handleGiveFeedback = () => {
    setShowGiveFeedbackDialog(true);
  };

  const handleAIFeedbackHelper = () => {
    toast.info('AI Feedback Helper activated - analyzing context...');
  };

  const handleSubmitFeedback = () => {
    if (!newFeedback.recipient || !newFeedback.message) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    toast.success(`Feedback sent to ${newFeedback.recipient}`);
    setShowGiveFeedbackDialog(false);
    setNewFeedback({ recipient: '', type: '', message: '', rating: 0 });
  };

  const handleProvideFeedback = (requesterName: string) => {
    toast.success(`Feedback form opened for ${requesterName}`);
  };

  const handleGetAIWritingHelp = () => {
    toast.info('AI is analyzing your feedback style and providing suggestions...');
  };

  const handleViewAllInsights = () => {
    toast.info('Detailed feedback insights coming soon');
  };

  const handleQuickAction = (action: string) => {
    const actions = {
      'give-feedback': () => setShowGiveFeedbackDialog(true),
      'request-feedback': () => toast.info('Feedback request sent to your manager'),
      'view-all-feedback': () => toast.info('Opening comprehensive feedback view'),
      'feedback-analytics': () => toast.info('Feedback analytics dashboard coming soon')
    };
    
    const actionFn = actions[action as keyof typeof actions];
    if (actionFn) actionFn();
  };
  const receivedFeedback = [
    {
      id: 1,
      from: 'Michael Chen',
      fromRole: 'Engineering Manager',
      type: 'Performance Review',
      message: 'Sarah has consistently delivered high-quality work and shown excellent leadership skills in the React migration project. Her technical expertise and collaborative approach make her a valuable team member.',
      rating: 5,
      date: '2024-12-10',
      category: 'Performance'
    },
    {
      id: 2,
      from: 'Alex Johnson',
      fromRole: 'Senior Developer',
      type: 'Peer Feedback',
      message: 'Great collaboration on the API integration. Sarah\'s code reviews are thorough and her suggestions always improve the overall quality of our codebase.',
      rating: 5,
      date: '2024-12-08',
      category: 'Collaboration'
    },
    {
      id: 3,
      from: 'Emily Rodriguez',
      fromRole: 'Product Manager',
      type: 'Project Feedback',
      message: 'Excellent work on the user dashboard redesign. The implementation exceeded expectations and the user feedback has been overwhelmingly positive.',
      rating: 4,
      date: '2024-12-05',
      category: 'Project Work'
    }
  ];

  const givenFeedback = [
    {
      id: 1,
      to: 'David Kim',
      toRole: 'DevOps Engineer',
      type: 'Peer Feedback',
      message: 'David has been instrumental in improving our deployment pipeline. His expertise in Kubernetes has helped reduce deployment time by 40%.',
      rating: 5,
      date: '2024-12-09',
      category: 'Technical Skills'
    },
    {
      id: 2,
      to: 'Maria Rodriguez',
      toRole: 'UI/UX Designer',
      type: 'Collaboration',
      message: 'Maria\'s design system work has significantly improved our development workflow. The components are well-documented and easy to implement.',
      rating: 4,
      date: '2024-12-07',
      category: 'Design'
    }
  ];

  const feedbackRequests = [
    {
      id: 1,
      from: 'Lisa Wang',
      fromRole: 'Junior Developer',
      project: 'E-commerce Platform',
      requestDate: '2024-12-12',
      dueDate: '2024-12-19',
      status: 'pending'
    },
    {
      id: 2,
      from: 'James Wilson',
      fromRole: 'Product Designer',
      project: 'Mobile App Redesign',
      requestDate: '2024-12-11',
      dueDate: '2024-12-18',
      status: 'pending'
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? 'text-yellow-500 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Performance': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'Collaboration': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'Project Work': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400';
      case 'Technical Skills': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400';
      case 'Design': return 'bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  return (
    <DashboardLayout userRole="employee">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Feedback & Recognition</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Give and receive feedback to foster growth and collaboration
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button 
              className="bg-gradient-to-r from-blue-600 to-teal-600"
              onClick={handleGiveFeedback}
            >
              <Plus className="w-4 h-4 mr-2" />
              Give Feedback
            </Button>
            <Button variant="outline" onClick={handleAIFeedbackHelper}>
              <Bot className="w-4 h-4 mr-2" />
              AI Feedback Helper
            </Button>
          </div>
        </div>

        {/* Feedback Overview Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Received</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">24</p>
                  <p className="text-sm text-green-600 mt-1">+3 this month</p>
                </div>
                <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
                  <MessageSquare className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Given</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">18</p>
                  <p className="text-sm text-blue-600 mt-1">+2 this month</p>
                </div>
                <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full">
                  <ThumbsUp className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Avg. Rating</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">4.7</p>
                  <div className="flex items-center mt-1">
                    {renderStars(5).slice(0, 4)}
                    <Star className="w-4 h-4 text-yellow-500 fill-current opacity-70" />
                  </div>
                </div>
                <div className="p-3 bg-yellow-100 dark:bg-yellow-900/20 rounded-full">
                  <Star className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Recognition</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">7</p>
                  <p className="text-sm text-purple-600 mt-1">Badges earned</p>
                </div>
                <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full">
                  <Award className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="received">Received Feedback</TabsTrigger>
                <TabsTrigger value="given">Given Feedback</TabsTrigger>
                <TabsTrigger value="requests">Requests</TabsTrigger>
              </TabsList>

              {/* Received Feedback Tab */}
              <TabsContent value="received" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl">Feedback Received</CardTitle>
                    <CardDescription>Feedback and reviews you've received from colleagues</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {receivedFeedback.map((feedback) => (
                      <div key={feedback.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-start space-x-3">
                            <Avatar className="w-10 h-10">
                              <AvatarImage src="" alt={feedback.from} />
                              <AvatarFallback className="bg-gradient-to-r from-blue-600 to-teal-600 text-white">
                                {feedback.from.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium text-slate-900 dark:text-white">{feedback.from}</p>
                              <p className="text-sm text-slate-600 dark:text-slate-400">{feedback.fromRole}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center space-x-1 mb-1">
                              {renderStars(feedback.rating)}
                            </div>
                            <Badge className={getCategoryColor(feedback.category)}>{feedback.category}</Badge>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <p className="text-slate-700 dark:text-slate-300">{feedback.message}</p>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-slate-500 dark:text-slate-400">
                              {new Date(feedback.date).toLocaleDateString()}
                            </span>
                            <span className="text-slate-600 dark:text-slate-400 font-medium">{feedback.type}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Given Feedback Tab */}
              <TabsContent value="given" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl">Feedback Given</CardTitle>
                    <CardDescription>Feedback you've provided to your colleagues</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {givenFeedback.map((feedback) => (
                      <div key={feedback.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-start space-x-3">
                            <Avatar className="w-10 h-10">
                              <AvatarImage src="" alt={feedback.to} />
                              <AvatarFallback className="bg-gradient-to-r from-green-600 to-teal-600 text-white">
                                {feedback.to.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium text-slate-900 dark:text-white">{feedback.to}</p>
                              <p className="text-sm text-slate-600 dark:text-slate-400">{feedback.toRole}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center space-x-1 mb-1">
                              {renderStars(feedback.rating)}
                            </div>
                            <Badge className={getCategoryColor(feedback.category)}>{feedback.category}</Badge>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <p className="text-slate-700 dark:text-slate-300">{feedback.message}</p>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-slate-500 dark:text-slate-400">
                              {new Date(feedback.date).toLocaleDateString()}
                            </span>
                            <span className="text-slate-600 dark:text-slate-400 font-medium">{feedback.type}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Feedback Requests Tab */}
              <TabsContent value="requests" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl">Feedback Requests</CardTitle>
                    <CardDescription>Pending feedback requests from your colleagues</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {feedbackRequests.map((request) => (
                      <div key={request.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-start space-x-3">
                            <Avatar className="w-10 h-10">
                              <AvatarImage src="" alt={request.from} />
                              <AvatarFallback className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                                {request.from.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium text-slate-900 dark:text-white">{request.from}</p>
                              <p className="text-sm text-slate-600 dark:text-slate-400">{request.fromRole}</p>
                              <p className="text-sm text-slate-500 dark:text-slate-500 mt-1">Project: {request.project}</p>
                            </div>
                          </div>
                          <Badge variant="secondary">Pending</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-slate-600 dark:text-slate-400">
                            <p>Requested: {new Date(request.requestDate).toLocaleDateString()}</p>
                            <p>Due: {new Date(request.dueDate).toLocaleDateString()}</p>
                          </div>
                          <Button 
                            size="sm" 
                            className="bg-gradient-to-r from-blue-600 to-teal-600"
                            onClick={() => handleProvideFeedback(request.from)}
                          >
                            <Send className="w-4 h-4 mr-1" />
                            Provide Feedback
                          </Button>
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
            {/* AI Feedback Insights */}
            <Card className="border-2 border-green-200 dark:border-green-800 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/50 dark:to-emerald-950/50">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center text-lg">
                  <Bot className="w-5 h-5 mr-2 text-green-600" />
                  AI Feedback Insights
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-3 bg-white/60 dark:bg-slate-800/60 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <TrendingUp className="w-4 h-4 text-blue-600" />
                    <p className="text-sm font-medium text-slate-900 dark:text-white">Feedback Trend</p>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Your feedback quality has improved 25% this quarter. Keep focusing on specific examples.
                  </p>
                </div>
                <div className="p-3 bg-white/60 dark:bg-slate-800/60 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Lightbulb className="w-4 h-4 text-yellow-600" />
                    <p className="text-sm font-medium text-slate-900 dark:text-white">Suggestion</p>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Consider requesting feedback on your presentation skills from recent project stakeholders.
                  </p>
                </div>
                <Button size="sm" variant="outline" className="w-full" onClick={handleGetAIWritingHelp}>
                  Get AI Writing Help
                </Button>
              </CardContent>
            </Card>

            {/* Recognition Badges */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <Award className="w-5 h-5 mr-2" />
                  Recognition Badges
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { name: 'Team Player', icon: Users, color: 'bg-blue-100 text-blue-700' },
                  { name: 'Innovation Leader', icon: Lightbulb, color: 'bg-yellow-100 text-yellow-700' },
                  { name: 'Mentor', icon: Heart, color: 'bg-pink-100 text-pink-700' },
                  { name: 'Problem Solver', icon: Target, color: 'bg-green-100 text-green-700' },
                  { name: 'High Performer', icon: Zap, color: 'bg-purple-100 text-purple-700' }
                ].map((badge, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                    <div className={`p-2 ${badge.color} rounded-full`}>
                      <badge.icon className="w-4 h-4" />
                    </div>
                    <span className="font-medium text-slate-900 dark:text-white">{badge.name}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full justify-start" 
                  size="sm"
                  onClick={() => handleQuickAction('give-feedback')}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Give Feedback
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start" 
                  size="sm"
                  onClick={() => handleQuickAction('request-feedback')}
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Request Feedback
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start" 
                  size="sm"
                  onClick={() => handleQuickAction('view-all-feedback')}
                >
                  <Eye className="w-4 h-4 mr-2" />
                  View All Feedback
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start" 
                  size="sm"
                  onClick={() => handleQuickAction('feedback-analytics')}
                >
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Feedback Analytics
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Give Feedback Dialog */}
        <Dialog open={showGiveFeedbackDialog} onOpenChange={setShowGiveFeedbackDialog}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Give Feedback</DialogTitle>
              <DialogDescription>
                Provide constructive feedback to a colleague
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="recipient">Recipient</Label>
                <Select onValueChange={(value) => setNewFeedback(prev => ({ ...prev, recipient: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select colleague" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="alex-chen">Alex Chen</SelectItem>
                    <SelectItem value="maria-rodriguez">Maria Rodriguez</SelectItem>
                    <SelectItem value="david-kim">David Kim</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="feedback-type">Feedback Type</Label>
                <Select onValueChange={(value) => setNewFeedback(prev => ({ ...prev, type: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="peer">Peer Feedback</SelectItem>
                    <SelectItem value="project">Project Feedback</SelectItem>
                    <SelectItem value="collaboration">Collaboration</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="feedback-message">Message</Label>
                <Textarea
                  id="feedback-message"
                  placeholder="Write your feedback here..."
                  value={newFeedback.message}
                  onChange={(e) => setNewFeedback(prev => ({ ...prev, message: e.target.value }))}
                  rows={4}
                />
              </div>
              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowGiveFeedbackDialog(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSubmitFeedback} className="bg-gradient-to-r from-blue-600 to-teal-600">
                  <Send className="w-4 h-4 mr-2" />
                  Send Feedback
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}