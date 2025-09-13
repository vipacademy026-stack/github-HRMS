'use client';

import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { 
  Bot, Sparkles, TrendingUp, Users, Target, 
  Calendar, MessageSquare, Award, Zap, FileText,
  Clock, CheckCircle, AlertTriangle, BarChart3
} from 'lucide-react';

export default function AISummariesPage() {
  const aiInsights = [
    {
      id: 1,
      title: 'Team Performance Trend',
      summary: 'Your team\'s performance has increased by 15% this quarter, with Sarah Johnson and Alex Chen leading in goal completion rates.',
      category: 'Performance',
      confidence: 94,
      actionable: true,
      generatedAt: '2024-12-20T10:30:00Z'
    },
    {
      id: 2,
      title: 'Retention Risk Analysis',
      summary: 'David Kim shows signs of disengagement based on recent activity patterns. Consider scheduling a 1:1 meeting to discuss career development.',
      category: 'Retention',
      confidence: 87,
      actionable: true,
      generatedAt: '2024-12-20T09:15:00Z'
    },
    {
      id: 3,
      title: 'Skill Gap Identification',
      summary: 'Team would benefit from advanced cloud architecture training. 3 upcoming projects require AWS expertise that could be strengthened.',
      category: 'Development',
      confidence: 91,
      actionable: true,
      generatedAt: '2024-12-20T08:45:00Z'
    }
  ];

  const teamSummary = {
    totalMembers: 12,
    avgPerformance: 87,
    goalsOnTrack: 89,
    upcomingReviews: 3,
    trainingNeeded: 5
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Performance': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'Retention': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'Development': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Performance': return <TrendingUp className="w-4 h-4" />;
      case 'Retention': return <Users className="w-4 h-4" />;
      case 'Development': return <Target className="w-4 h-4" />;
      default: return <Bot className="w-4 h-4" />;
    }
  };

  return (
    <DashboardLayout userRole="manager">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center">
              <div className="p-2 bg-gradient-to-r from-blue-600 to-teal-600 rounded-lg mr-4">
                <Bot className="w-8 h-8 text-white" />
              </div>
              AI Team Summaries
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              AI-powered insights and recommendations for your team management
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button className="bg-gradient-to-r from-blue-600 to-teal-600">
              <Sparkles className="w-4 h-4 mr-2" />
              Generate New Insights
            </Button>
            <Button variant="outline">
              <BarChart3 className="w-4 h-4 mr-2" />
              View Analytics
            </Button>
          </div>
        </div>

        {/* Team Overview Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Team Members</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{teamSummary.totalMembers}</p>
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
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Avg Performance</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{teamSummary.avgPerformance}%</p>
                </div>
                <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Goals On Track</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{teamSummary.goalsOnTrack}%</p>
                </div>
                <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full">
                  <Target className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Upcoming Reviews</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{teamSummary.upcomingReviews}</p>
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
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Training Needed</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{teamSummary.trainingNeeded}</p>
                </div>
                <div className="p-3 bg-yellow-100 dark:bg-yellow-900/20 rounded-full">
                  <Award className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* AI Insights */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl flex items-center">
                  <Sparkles className="w-6 h-6 mr-2 text-blue-600" />
                  AI-Generated Insights
                </CardTitle>
                <CardDescription>
                  Intelligent analysis and recommendations based on your team's data
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {aiInsights.map((insight) => (
                  <div key={insight.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-start space-x-3">
                        <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                          {getCategoryIcon(insight.category)}
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{insight.title}</h3>
                          <Badge className={getCategoryColor(insight.category)} variant="secondary">
                            {insight.category}
                          </Badge>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-1 mb-1">
                          <Zap className="w-4 h-4 text-yellow-500" />
                          <span className="text-sm font-medium text-slate-900 dark:text-white">{insight.confidence}%</span>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">Confidence</p>
                      </div>
                    </div>
                    
                    <p className="text-slate-700 dark:text-slate-300 mb-4">{insight.summary}</p>
                    
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        Generated {new Date(insight.generatedAt).toLocaleString()}
                      </p>
                      {insight.actionable && (
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm">
                            <MessageSquare className="w-4 h-4 mr-1" />
                            Discuss
                          </Button>
                          <Button size="sm" className="bg-gradient-to-r from-blue-600 to-teal-600">
                            Take Action
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* AI Summary Stats */}
            <Card className="border-2 border-blue-200 dark:border-blue-800 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/50 dark:to-indigo-950/50">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center text-lg">
                  <Bot className="w-5 h-5 mr-2 text-blue-600" />
                  AI Analysis Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600 dark:text-slate-400">Insights Generated</span>
                    <span className="font-semibold text-slate-900 dark:text-white">{aiInsights.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600 dark:text-slate-400">Actionable Items</span>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {aiInsights.filter(i => i.actionable).length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600 dark:text-slate-400">Avg Confidence</span>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {Math.round(aiInsights.reduce((acc, i) => acc + i.confidence, 0) / aiInsights.length)}%
                    </span>
                  </div>
                </div>
                <Button size="sm" variant="outline" className="w-full">
                  <FileText className="w-4 h-4 mr-2" />
                  Export Summary Report
                </Button>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start" size="sm">
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Team Meeting
                </Button>
                <Button variant="outline" className="w-full justify-start" size="sm">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Send Team Update
                </Button>
                <Button variant="outline" className="w-full justify-start" size="sm">
                  <Target className="w-4 h-4 mr-2" />
                  Review Team Goals
                </Button>
                <Button variant="outline" className="w-full justify-start" size="sm">
                  <Award className="w-4 h-4 mr-2" />
                  Recognize Achievement
                </Button>
              </CardContent>
            </Card>

            {/* Recent AI Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recent AI Activity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  {
                    action: 'Performance analysis completed',
                    time: '2 hours ago',
                    icon: TrendingUp,
                    color: 'text-green-600'
                  },
                  {
                    action: 'Retention risk assessment',
                    time: '4 hours ago',
                    icon: AlertTriangle,
                    color: 'text-orange-600'
                  },
                  {
                    action: 'Skill gap analysis generated',
                    time: '6 hours ago',
                    icon: Target,
                    color: 'text-blue-600'
                  }
                ].map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <activity.icon className={`w-4 h-4 mt-0.5 ${activity.color}`} />
                    <div className="flex-1">
                      <p className="text-sm text-slate-900 dark:text-white">{activity.action}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}