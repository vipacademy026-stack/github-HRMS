'use client';

import { useState } from 'react';
import { aiService } from '@/lib/ai-service';
import { AIConfigDialog } from '@/components/ai-config-dialog';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { AIAssistant } from '@/components/ai-assistant';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Bot, Sparkles, Zap, MessageSquare, FileText, 
  Calendar, TrendingUp, Users, Lightbulb, Clock,
  Star, Award, Target, BookOpen, Settings
} from 'lucide-react';

export default function AIAssistantPage() {
  const [showConfig, setShowConfig] = useState(false);

  const aiFeatures = [
    {
      icon: FileText,
      title: 'Smart Document Generation',
      description: 'Generate performance summaries, goal updates, and self-assessments automatically',
      category: 'Documents'
    },
    {
      icon: Calendar,
      title: 'Intelligent Scheduling',
      description: 'Find optimal meeting times and manage your calendar with AI suggestions',
      category: 'Scheduling'
    },
    {
      icon: TrendingUp,
      title: 'Performance Insights',
      description: 'Get personalized insights on your performance trends and improvement areas',
      category: 'Analytics'
    },
    {
      icon: BookOpen,
      title: 'Learning Recommendations',
      description: 'Receive AI-curated learning paths based on your career goals and skills',
      category: 'Learning'
    },
    {
      icon: Target,
      title: 'Goal Optimization',
      description: 'Get suggestions for goal setting and tracking based on your role and aspirations',
      category: 'Goals'
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Find the best team members for projects and collaboration opportunities',
      category: 'Collaboration'
    }
  ];

  const recentInteractions = [
    {
      time: '2 hours ago',
      query: 'Help me update my Q4 performance review',
      result: 'Generated comprehensive self-assessment with key achievements',
      type: 'success'
    },
    {
      time: '1 day ago',
      query: 'What learning courses should I take?',
      result: 'Recommended 3 courses: Advanced React, System Design, Leadership Skills',
      type: 'success'
    },
    {
      time: '3 days ago',
      query: 'Schedule a team meeting for next week',
      result: 'Found optimal time slot: Wednesday 2 PM, sent calendar invites',
      type: 'success'
    }
  ];

  const quickActions = [
    { icon: FileText, label: 'Generate Performance Summary', color: 'bg-blue-100 text-blue-700' },
    { icon: Calendar, label: 'Request Time Off', color: 'bg-green-100 text-green-700' },
    { icon: Target, label: 'Update Goal Progress', color: 'bg-purple-100 text-purple-700' },
    { icon: BookOpen, label: 'Find Learning Resources', color: 'bg-orange-100 text-orange-700' },
    { icon: Users, label: 'Team Availability Check', color: 'bg-teal-100 text-teal-700' },
    { icon: TrendingUp, label: 'Career Path Analysis', color: 'bg-pink-100 text-pink-700' }
  ];

  const handleConfigureAI = () => {
    setShowConfig(true);
  };

  return (
    <DashboardLayout userRole="employee">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center">
              <div className="p-2 bg-gradient-to-r from-blue-600 to-teal-600 rounded-lg mr-4">
                <Bot className="w-8 h-8 text-white" />
              </div>
              AI Assistant
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Your intelligent HR companion powered by advanced AI
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Badge variant="secondary" className="w-fit">
              <Sparkles className="w-4 h-4 mr-2" />
              {aiService.isConfigured() ? 'AI-Powered' : 'AI Not Configured'}
            </Badge>
            <Button variant="outline" onClick={handleConfigureAI}>
              <Settings className="w-4 h-4 mr-2" />
              Configure AI
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* AI Chat Interface */}
          <div className="lg:col-span-2">
            <AIAssistant userRole="employee" className="h-[600px]" />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <Zap className="w-5 h-5 mr-2" />
                  Quick Actions
                </CardTitle>
                <CardDescription>Common tasks you can ask me to help with</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-3">
                {quickActions.map((action, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="h-auto p-3 flex flex-col items-center text-center space-y-2"
                  >
                    <div className={`p-2 ${action.color} rounded-full`}>
                      <action.icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs leading-tight">{action.label}</span>
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* Recent Interactions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <Clock className="w-5 h-5 mr-2" />
                  Recent Interactions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentInteractions.map((interaction, index) => (
                  <div key={index} className="space-y-2 pb-3 border-b border-slate-200 dark:border-slate-700 last:border-b-0">
                    <div className="flex items-start justify-between">
                      <p className="text-sm font-medium text-slate-900 dark:text-white">
                        {interaction.query}
                      </p>
                      <span className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap ml-2">
                        {interaction.time}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {interaction.result}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* AI Capabilities */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <Lightbulb className="w-5 h-5 mr-2" />
                  AI Capabilities
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-slate-700 dark:text-slate-300">Natural language processing</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-slate-700 dark:text-slate-300">Document generation</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-slate-700 dark:text-slate-300">Data analysis & insights</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-slate-700 dark:text-slate-300">Personalized recommendations</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-slate-700 dark:text-slate-300">24/7 availability</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* AI Features Grid */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center text-xl">
              <Star className="w-6 h-6 mr-2" />
              AI-Powered Features
            </CardTitle>
            <CardDescription>
              Explore the intelligent capabilities designed to enhance your HR experience
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {aiFeatures.map((feature, index) => (
                <div key={index} className="p-4 border border-slate-200 dark:border-slate-700 rounded-lg hover:shadow-md transition-shadow">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-gradient-to-r from-blue-100 to-teal-100 dark:from-blue-900/30 dark:to-teal-900/30 rounded-lg">
                      <feature.icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-slate-900 dark:text-white">{feature.title}</h3>
                        <Badge variant="outline" className="text-xs">{feature.category}</Badge>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{feature.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <AIConfigDialog open={showConfig} onOpenChange={setShowConfig} />
    </DashboardLayout>
  );
}