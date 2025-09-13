'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Shield, FileText, AlertTriangle, CheckCircle, Clock,
  Search, Filter, Plus, Eye, Edit, Download,
  Users, TrendingUp, Bot, BarChart3, BookOpen,
  Gavel, Lock, Globe, Award, Zap
} from 'lucide-react';

export default function PoliciesCompliancePage() {
  const [activeTab, setActiveTab] = useState('policies');

  const policies = [
    {
      id: 1,
      title: 'Code of Conduct',
      category: 'Ethics',
      version: '3.2',
      lastUpdated: '2024-11-15',
      status: 'active',
      compliance: 98,
      acknowledgedBy: 1221,
      totalEmployees: 1247,
      mandatory: true,
      nextReview: '2025-11-15'
    },
    {
      id: 2,
      title: 'Data Privacy & Security Policy',
      category: 'Security',
      version: '2.1',
      lastUpdated: '2024-10-20',
      status: 'active',
      compliance: 94,
      acknowledgedBy: 1172,
      totalEmployees: 1247,
      mandatory: true,
      nextReview: '2025-10-20'
    },
    {
      id: 3,
      title: 'Remote Work Guidelines',
      category: 'Operations',
      version: '1.5',
      lastUpdated: '2024-09-10',
      status: 'active',
      compliance: 87,
      acknowledgedBy: 1085,
      totalEmployees: 1247,
      mandatory: false,
      nextReview: '2025-03-10'
    },
    {
      id: 4,
      title: 'Anti-Harassment Policy',
      category: 'HR',
      version: '4.0',
      lastUpdated: '2024-08-05',
      status: 'active',
      compliance: 96,
      acknowledgedBy: 1197,
      totalEmployees: 1247,
      mandatory: true,
      nextReview: '2025-08-05'
    },
    {
      id: 5,
      title: 'Expense Reimbursement Policy',
      category: 'Finance',
      version: '2.3',
      lastUpdated: '2024-07-12',
      status: 'under-review',
      compliance: 89,
      acknowledgedBy: 1109,
      totalEmployees: 1247,
      mandatory: true,
      nextReview: '2025-01-12'
    }
  ];

  const complianceTraining = [
    {
      id: 1,
      title: 'Data Privacy Fundamentals',
      type: 'Online Course',
      duration: '45 minutes',
      completion: 94,
      enrolled: 1247,
      completed: 1172,
      deadline: '2024-12-31',
      mandatory: true,
      category: 'Security'
    },
    {
      id: 2,
      title: 'Workplace Safety Training',
      type: 'Interactive Module',
      duration: '30 minutes',
      completion: 87,
      enrolled: 1247,
      completed: 1085,
      deadline: '2025-01-15',
      mandatory: true,
      category: 'Safety'
    },
    {
      id: 3,
      title: 'Diversity & Inclusion Workshop',
      type: 'Live Session',
      duration: '2 hours',
      completion: 72,
      enrolled: 1247,
      completed: 898,
      deadline: '2024-12-15',
      mandatory: true,
      category: 'HR'
    }
  ];

  const complianceMetrics = {
    overallCompliance: 92,
    policiesActive: 15,
    trainingModules: 8,
    pendingAcknowledgments: 156
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Ethics': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400';
      case 'Security': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'Operations': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'HR': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'Finance': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400';
      case 'Safety': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'under-review': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'draft': return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getComplianceColor = (compliance: number) => {
    if (compliance >= 95) return 'text-green-600';
    if (compliance >= 85) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <DashboardLayout userRole="hr">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Policies & Compliance</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Manage organizational policies, compliance training, and regulatory requirements
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button className="bg-gradient-to-r from-blue-600 to-teal-600">
              <Plus className="w-4 h-4 mr-2" />
              New Policy
            </Button>
            <Button variant="outline">
              <Bot className="w-4 h-4 mr-2" />
              AI Compliance Assistant
            </Button>
          </div>
        </div>

        {/* Compliance Overview Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Overall Compliance</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{complianceMetrics.overallCompliance}%</p>
                  <p className="text-sm text-green-600 mt-1">Above target</p>
                </div>
                <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Active Policies</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{complianceMetrics.policiesActive}</p>
                  <p className="text-sm text-blue-600 mt-1">All current</p>
                </div>
                <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
                  <FileText className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Training Modules</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{complianceMetrics.trainingModules}</p>
                  <p className="text-sm text-purple-600 mt-1">Available</p>
                </div>
                <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full">
                  <BookOpen className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Pending Actions</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{complianceMetrics.pendingAcknowledgments}</p>
                  <p className="text-sm text-orange-600 mt-1">Need attention</p>
                </div>
                <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-full">
                  <AlertTriangle className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="policies">Policies</TabsTrigger>
            <TabsTrigger value="training">Compliance Training</TabsTrigger>
            <TabsTrigger value="audits">Audits & Reports</TabsTrigger>
          </TabsList>

          {/* Policies Tab */}
          <TabsContent value="policies" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                  <CardTitle className="text-xl">Organization Policies</CardTitle>
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <Input placeholder="Search policies..." className="pl-10 w-64" />
                    </div>
                    <Select>
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="Category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Categories</SelectItem>
                        <SelectItem value="ethics">Ethics</SelectItem>
                        <SelectItem value="security">Security</SelectItem>
                        <SelectItem value="hr">HR</SelectItem>
                        <SelectItem value="operations">Operations</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" />
                      Filter
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {policies.map((policy) => (
                  <div key={policy.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{policy.title}</h3>
                          <Badge className={getCategoryColor(policy.category)}>{policy.category}</Badge>
                          <Badge className={getStatusColor(policy.status)}>
                            {policy.status.replace('-', ' ')}
                          </Badge>
                          {policy.mandatory && (
                            <Badge variant="destructive" className="text-xs">Mandatory</Badge>
                          )}
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-slate-600 dark:text-slate-400">
                          <span>Version {policy.version}</span>
                          <span>Updated: {new Date(policy.lastUpdated).toLocaleDateString()}</span>
                          <span>Next review: {new Date(policy.nextReview).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className={`text-lg font-bold ${getComplianceColor(policy.compliance)}`}>
                            {policy.compliance}%
                          </span>
                        </div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Compliance</p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-600 dark:text-slate-400">Employee Acknowledgment</span>
                          <span className="font-medium text-slate-900 dark:text-white">
                            {policy.acknowledgedBy}/{policy.totalEmployees}
                          </span>
                        </div>
                        <Progress value={policy.compliance} className="h-2" />
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-700">
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          {policy.totalEmployees - policy.acknowledgedBy} employees pending acknowledgment
                        </p>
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
                            <Download className="w-4 h-4 mr-1" />
                            Download
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Compliance Training Tab */}
          <TabsContent value="training" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                  <CardTitle className="text-xl">Compliance Training Programs</CardTitle>
                  <div className="flex items-center space-x-3">
                    <Button className="bg-gradient-to-r from-green-600 to-emerald-600">
                      <Plus className="w-4 h-4 mr-2" />
                      New Training
                    </Button>
                    <Button variant="outline">
                      <BarChart3 className="w-4 h-4 mr-2" />
                      Training Analytics
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {complianceTraining.map((training) => (
                  <div key={training.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{training.title}</h3>
                          <Badge className={getCategoryColor(training.category)}>{training.category}</Badge>
                          {training.mandatory && (
                            <Badge variant="destructive" className="text-xs">Mandatory</Badge>
                          )}
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-slate-600 dark:text-slate-400">
                          <span className="flex items-center space-x-1">
                            <BookOpen className="w-3 h-3" />
                            <span>{training.type}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Clock className="w-3 h-3" />
                            <span>{training.duration}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Users className="w-3 h-3" />
                            <span>{training.enrolled} enrolled</span>
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className={`text-lg font-bold ${getComplianceColor(training.completion)}`}>
                            {training.completion}%
                          </span>
                        </div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Completion</p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-600 dark:text-slate-400">Training Progress</span>
                          <span className="font-medium text-slate-900 dark:text-white">
                            {training.completed}/{training.enrolled}
                          </span>
                        </div>
                        <Progress value={training.completion} className="h-2" />
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-700">
                        <div className="flex items-center space-x-4 text-sm text-slate-500 dark:text-slate-400">
                          <span>Deadline: {new Date(training.deadline).toLocaleDateString()}</span>
                          <span>{training.enrolled - training.completed} pending</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm">
                            <Eye className="w-4 h-4 mr-1" />
                            View
                          </Button>
                          <Button variant="outline" size="sm">
                            <Users className="w-4 h-4 mr-1" />
                            Manage
                          </Button>
                          <Button size="sm" className="bg-gradient-to-r from-blue-600 to-teal-600">
                            <TrendingUp className="w-4 h-4 mr-1" />
                            Track Progress
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Audits & Reports Tab */}
          <TabsContent value="audits" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Gavel className="w-5 h-5 mr-2" />
                    Compliance Audits
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    {
                      title: 'Annual Compliance Audit',
                      status: 'completed',
                      date: '2024-11-30',
                      score: 96,
                      findings: 2
                    },
                    {
                      title: 'Data Privacy Assessment',
                      status: 'in-progress',
                      date: '2024-12-15',
                      score: null,
                      findings: null
                    },
                    {
                      title: 'Safety Compliance Review',
                      status: 'scheduled',
                      date: '2025-01-20',
                      score: null,
                      findings: null
                    }
                  ].map((audit, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white">{audit.title}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          {new Date(audit.date).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <Badge className={getStatusColor(audit.status)}>
                          {audit.status.replace('-', ' ')}
                        </Badge>
                        {audit.score && (
                          <p className="text-sm text-green-600 mt-1">Score: {audit.score}%</p>
                        )}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart3 className="w-5 h-5 mr-2" />
                    Compliance Reports
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    {
                      title: 'Monthly Compliance Dashboard',
                      type: 'Automated',
                      lastGenerated: '2024-12-01',
                      frequency: 'Monthly'
                    },
                    {
                      title: 'Policy Acknowledgment Report',
                      type: 'On-demand',
                      lastGenerated: '2024-11-28',
                      frequency: 'Weekly'
                    },
                    {
                      title: 'Training Completion Analysis',
                      type: 'Automated',
                      lastGenerated: '2024-11-25',
                      frequency: 'Bi-weekly'
                    }
                  ].map((report, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white">{report.title}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          {report.frequency} • Last: {new Date(report.lastGenerated).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-1" />
                          View
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-1" />
                          Download
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* AI Compliance Insights */}
        <Card className="border-2 border-blue-200 dark:border-blue-800 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/50 dark:to-indigo-950/50">
          <CardHeader>
            <CardTitle className="flex items-center text-xl">
              <Bot className="w-6 h-6 mr-2 text-blue-600" />
              AI Compliance Insights
            </CardTitle>
            <CardDescription>
              Intelligent recommendations for improving compliance and policy management
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-white/60 dark:bg-slate-800/60 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Zap className="w-4 h-4 text-yellow-600" />
                <p className="text-sm font-medium text-slate-900 dark:text-white">Policy Update Alert</p>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Remote work policy needs updating based on new state regulations. 78% of employees affected.
              </p>
            </div>
            <div className="p-4 bg-white/60 dark:bg-slate-800/60 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <TrendingUp className="w-4 h-4 text-green-600" />
                <p className="text-sm font-medium text-slate-900 dark:text-white">Training Efficiency</p>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Microlearning modules show 23% better completion rates than traditional training.
              </p>
            </div>
            <div className="p-4 bg-white/60 dark:bg-slate-800/60 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Award className="w-4 h-4 text-purple-600" />
                <p className="text-sm font-medium text-slate-900 dark:text-white">Compliance Excellence</p>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Your organization ranks in the top 10% for compliance management efficiency.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}