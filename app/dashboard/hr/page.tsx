'use client';

import { useAuth } from '@/hooks/use-auth';
import { AuthGuard } from '@/components/auth/auth-guard';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  Users, UserPlus, TrendingUp, TrendingDown, Building2,
  Calendar, Briefcase, FileText, Bot, BarChart3,
  AlertTriangle, CheckCircle, Clock, DollarSign,
  Globe, Shield, Award, Zap
} from 'lucide-react';
import { toast } from 'sonner';
import { testDatabaseConnection } from '@/lib/database-test';

export default function HRDashboard() {
  const { user } = useAuth();
  const router = useRouter();
  const [showAIAssistant, setShowAIAssistant] = useState(false);

  const handleAIAssistant = () => {
    setShowAIAssistant(true);
    router.push('/dashboard/hr/ai-tools');
  };

  const handleAdvancedAnalytics = () => {
    router.push('/dashboard/hr/workforce-analytics');
  };

  const handleManageAll = () => {
    router.push('/dashboard/hr/recruitment');
  };

  const handleViewAllEmployees = () => {
    router.push('/dashboard/hr/candidates');
  };

  const handleActionClick = (actionType: string, count: number) => {
    const actions = {
      'overdue-reviews': () => {
        toast.info(`Opening ${count} overdue performance reviews`);
        router.push('/dashboard/hr/workflows');
      },
      'policy-acknowledgments': () => {
        toast.info(`Managing ${count} pending policy acknowledgments`);
        router.push('/dashboard/hr/policies-compliance');
      },
      'security-training': () => {
        toast.info(`Tracking ${count} employees with security training due`);
        router.push('/dashboard/hr/policies-compliance');
      },
      'office-planning': () => {
        toast.info('Opening office space planning tools');
        router.push('/dashboard/hr/settings');
      }
    };
    
    const action = actions[actionType as keyof typeof actions];
    if (action) action();
  };

  const handleGenerateFullReport = () => {
    toast.success('Generating comprehensive AI report...');
    setTimeout(() => {
      toast.success('AI report generated successfully');
    }, 2000);
  };

  const handleTestDatabase = async () => {
    toast.info('Testing database connection...');
    await testDatabaseConnection();
  };
  return (
    <AuthGuard requiredRole="hr">
      <DashboardLayout userRole="hr">
        <div className="space-y-8">
          {/* Welcome Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                Welcome {user?.first_name || 'HR Admin'} - HR Command Center 🎯
              </h1>
              <p className="text-slate-600 dark:text-slate-400 mt-1">
                Complete overview of your organization's human resources.
              </p>
            </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button 
              className="bg-gradient-to-r from-blue-600 to-teal-600"
              onClick={handleAIAssistant}
            >
              <Bot className="w-4 h-4 mr-2" />
              AI HR Assistant
            </Button>
            <Button variant="outline" onClick={handleAdvancedAnalytics}>
              <BarChart3 className="w-4 h-4 mr-2" />
              Advanced Analytics
            </Button>
            <Button variant="outline" onClick={handleTestDatabase}>
              <BarChart3 className="w-4 h-4 mr-2" />
              Test DB
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Employees</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">1,247</p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                    <span className="text-sm text-green-600">+12 this month</span>
                  </div>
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
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Open Positions</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">23</p>
                  <div className="flex items-center mt-2">
                    <Briefcase className="w-4 h-4 text-orange-500 mr-1" />
                    <span className="text-sm text-orange-600">5 urgent roles</span>
                  </div>
                </div>
                <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-full">
                  <UserPlus className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Attrition Rate</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">3.2%</p>
                  <div className="flex items-center mt-2">
                    <TrendingDown className="w-4 h-4 text-green-500 mr-1" />
                    <span className="text-sm text-green-600">-0.8% vs last quarter</span>
                  </div>
                </div>
                <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full">
                  <TrendingDown className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Avg. Salary</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">$78,500</p>
                  <div className="flex items-center mt-2">
                    <DollarSign className="w-4 h-4 text-purple-500 mr-1" />
                    <span className="text-sm text-purple-600">Market competitive</span>
                  </div>
                </div>
                <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full">
                  <DollarSign className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Recruitment Pipeline */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                <CardTitle className="text-xl font-semibold">Recruitment Pipeline</CardTitle>
                <Button variant="outline" size="sm" onClick={handleManageAll}>
                  Manage All
                </Button>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {[
                    { stage: 'Applications', count: 156, color: 'bg-blue-500' },
                    { stage: 'Screening', count: 42, color: 'bg-yellow-500' },
                    { stage: 'Interviews', count: 18, color: 'bg-orange-500' },
                    { stage: 'Offers', count: 8, color: 'bg-green-500' }
                  ].map((pipeline, index) => (
                    <div key={index} className="text-center p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                      <div className={`w-8 h-8 ${pipeline.color} rounded-full mx-auto mb-2 flex items-center justify-center text-white font-bold`}>
                        {pipeline.count}
                      </div>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">{pipeline.stage}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Active candidates</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Employee Lifecycle Status */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                <CardTitle className="text-xl font-semibold">Employee Lifecycle Status</CardTitle>
                <Button variant="outline" size="sm" onClick={handleViewAllEmployees}>
                  View All Employees
                </Button>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <p className="text-lg font-bold text-green-700 dark:text-green-400">1,184</p>
                    <p className="text-sm text-green-600 dark:text-green-400">Active Employees</p>
                  </div>
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                    <Clock className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <p className="text-lg font-bold text-blue-700 dark:text-blue-400">8</p>
                    <p className="text-sm text-blue-600 dark:text-blue-400">Onboarding</p>
                  </div>
                  <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-800">
                    <AlertTriangle className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <p className="text-lg font-bold text-orange-700 dark:text-orange-400">55</p>
                    <p className="text-sm text-orange-600 dark:text-orange-400">Notice Period</p>
                  </div>
                </div>

                {/* Department Breakdown */}
                <div className="space-y-4">
                  <h4 className="font-semibold text-slate-900 dark:text-white">Department Distribution</h4>
                  {[
                    { dept: 'Engineering', count: 456, percentage: 37, color: 'bg-blue-500' },
                    { dept: 'Sales & Marketing', count: 278, percentage: 22, color: 'bg-green-500' },
                    { dept: 'Operations', count: 198, percentage: 16, color: 'bg-purple-500' },
                    { dept: 'Product', count: 156, percentage: 13, color: 'bg-orange-500' },
                    { dept: 'HR & Admin', count: 89, percentage: 7, color: 'bg-teal-500' },
                    { dept: 'Finance', count: 70, percentage: 5, color: 'bg-pink-500' }
                  ].map((dept, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`w-3 h-3 ${dept.color} rounded-full`} />
                        <span className="text-sm text-slate-900 dark:text-white font-medium">{dept.dept}</span>
                      </div>
                      <div className="flex items-center space-x-4">
                        <Progress value={dept.percentage} className="w-20 h-2" />
                        <span className="text-sm text-slate-600 dark:text-slate-400 w-16">{dept.count} emp</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Policy Compliance */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                <CardTitle className="text-xl font-semibold">Policy Compliance & Training</CardTitle>
                <Button variant="outline" size="sm">
                  <FileText className="w-4 h-4 mr-2" />
                  Manage Policies
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  {
                    policy: 'Data Privacy & Security Training',
                    completion: 94,
                    pending: 75,
                    status: 'excellent',
                    deadline: 'Dec 31, 2024'
                  },
                  {
                    policy: 'Workplace Safety Certification',
                    completion: 87,
                    pending: 162,
                    status: 'good',
                    deadline: 'Jan 15, 2025'
                  },
                  {
                    policy: 'Code of Conduct Acknowledgment',
                    completion: 98,
                    pending: 25,
                    status: 'excellent',
                    deadline: 'Ongoing'
                  },
                  {
                    policy: 'Anti-Harassment Training',
                    completion: 72,
                    pending: 349,
                    status: 'needs-attention',
                    deadline: 'Dec 15, 2024'
                  }
                ].map((policy, index) => (
                  <div key={index} className="space-y-3 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-slate-900 dark:text-white">{policy.policy}</h4>
                      <Badge 
                        variant={
                          policy.status === 'excellent' ? 'default' : 
                          policy.status === 'good' ? 'secondary' : 'destructive'
                        }
                      >
                        {policy.completion}% Complete
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <Progress value={policy.completion} className="h-2" />
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-600 dark:text-slate-400">
                          {policy.pending} employees pending
                        </span>
                        <span className="text-slate-600 dark:text-slate-400">
                          Due: {policy.deadline}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* AI HR Insights */}
            <Card className="border-2 border-blue-200 dark:border-blue-800 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/50 dark:to-indigo-950/50">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center text-lg">
                  <Bot className="w-5 h-5 mr-2 text-blue-600" />
                  AI HR Intelligence
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-3 bg-white/60 dark:bg-slate-800/60 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Zap className="w-4 h-4 text-yellow-600" />
                    <p className="text-sm font-medium text-slate-900 dark:text-white">
                      Retention Alert
                    </p>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Engineering team showing 15% higher job search activity. Consider retention strategies.
                  </p>
                </div>
                <div className="p-3 bg-white/60 dark:bg-slate-800/60 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                    <p className="text-sm font-medium text-slate-900 dark:text-white">
                      Hiring Efficiency
                    </p>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Time-to-hire reduced by 18% after implementing AI screening.
                  </p>
                </div>
                <div className="p-3 bg-white/60 dark:bg-slate-800/60 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Award className="w-4 h-4 text-purple-600" />
                    <p className="text-sm font-medium text-slate-900 dark:text-white">
                      Performance Insight
                    </p>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Q4 performance reviews show 23% improvement in goal achievement rates.
                  </p>
                </div>
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="w-full"
                  onClick={handleGenerateFullReport}
                >
                  Generate Full Report
                </Button>
              </CardContent>
            </Card>

            {/* Critical Actions */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center">
                  <AlertTriangle className="w-5 h-5 mr-2 text-orange-600" />
                  Critical Actions Required
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  {
                    icon: Clock,
                    title: 'Overdue Performance Reviews',
                    count: 12,
                    color: 'text-red-600',
                    bgColor: 'bg-red-50 dark:bg-red-900/20'
                  },
                  {
                    icon: FileText,
                    title: 'Policy Acknowledgments',
                    count: 89,
                    color: 'text-orange-600',
                    bgColor: 'bg-orange-50 dark:bg-orange-900/20'
                  },
                  {
                    icon: Shield,
                    title: 'Security Training Due',
                    count: 156,
                    color: 'text-yellow-600',
                    bgColor: 'bg-yellow-50 dark:bg-yellow-900/20'
                  },
                  {
                    icon: Building2,
                    title: 'Office Space Planning',
                    count: 1,
                    color: 'text-blue-600',
                    bgColor: 'bg-blue-50 dark:bg-blue-900/20'
                  }
                ].map((action, index) => (
                  <div key={index} className={`flex items-center justify-between p-3 ${action.bgColor} rounded-lg`}>
                    <div className="flex items-center space-x-3">
                      <action.icon className={`w-5 h-5 ${action.color}`} />
                      <div>
                        <p className="text-sm font-medium text-slate-900 dark:text-white">{action.title}</p>
                        <p className="text-xs text-slate-600 dark:text-slate-400">
                          {action.count} {action.count === 1 ? 'item' : 'items'}
                        </p>
                      </div>
                    </div>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleActionClick(
                        action.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
                        action.count
                      )}
                    >
                      Action
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Global Workforce */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center">
                  <Globe className="w-5 h-5 mr-2 text-blue-600" />
                  Global Workforce
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { location: 'San Francisco, US', count: 487, flag: '🇺🇸' },
                  { location: 'London, UK', count: 298, flag: '🇬🇧' },
                  { location: 'Toronto, CA', count: 234, flag: '🇨🇦' },
                  { location: 'Berlin, DE', count: 156, flag: '🇩🇪' },
                  { location: 'Sydney, AU', count: 72, flag: '🇦🇺' }
                ].map((location, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className="text-lg">{location.flag}</span>
                      <div>
                        <p className="text-sm font-medium text-slate-900 dark:text-white">{location.location}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{location.count} employees</p>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
        </div>
      </DashboardLayout>
    </AuthGuard>
  );
}