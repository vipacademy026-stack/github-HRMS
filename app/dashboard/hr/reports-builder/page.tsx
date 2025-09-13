'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  FileText, Plus, Download, Eye, BarChart3, 
  Calendar, Users, TrendingUp, Filter, Bot,
  Settings, Clock, CheckCircle, Star
} from 'lucide-react';

export default function ReportsBuilderPage() {
  const [selectedMetrics, setSelectedMetrics] = useState<string[]>([]);

  const reportTemplates = [
    {
      id: 1,
      name: 'Executive HR Dashboard',
      description: 'High-level HR metrics for executive leadership',
      category: 'Executive',
      metrics: ['headcount', 'attrition', 'hiring', 'performance'],
      frequency: 'Monthly',
      lastGenerated: '2024-12-01'
    },
    {
      id: 2,
      name: 'Department Performance Report',
      description: 'Detailed performance analysis by department',
      category: 'Performance',
      metrics: ['performance', 'goals', 'engagement', 'productivity'],
      frequency: 'Quarterly',
      lastGenerated: '2024-11-30'
    },
    {
      id: 3,
      name: 'Diversity & Inclusion Report',
      description: 'Comprehensive D&I metrics and progress tracking',
      category: 'Diversity',
      metrics: ['diversity', 'inclusion', 'pay-equity', 'representation'],
      frequency: 'Quarterly',
      lastGenerated: '2024-11-15'
    }
  ];

  const availableMetrics = [
    { id: 'headcount', name: 'Employee Headcount', category: 'Workforce' },
    { id: 'attrition', name: 'Attrition Rate', category: 'Workforce' },
    { id: 'hiring', name: 'Hiring Metrics', category: 'Recruitment' },
    { id: 'performance', name: 'Performance Scores', category: 'Performance' },
    { id: 'engagement', name: 'Employee Engagement', category: 'Culture' },
    { id: 'diversity', name: 'Diversity Metrics', category: 'Diversity' },
    { id: 'compensation', name: 'Compensation Analysis', category: 'Compensation' },
    { id: 'training', name: 'Training Completion', category: 'Development' }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Executive': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400';
      case 'Performance': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'Diversity': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'Recruitment': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  return (
    <DashboardLayout userRole="hr">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Reports Builder</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Create custom HR reports and analytics dashboards
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button className="bg-gradient-to-r from-blue-600 to-teal-600">
              <Plus className="w-4 h-4 mr-2" />
              New Report
            </Button>
            <Button variant="outline">
              <Bot className="w-4 h-4 mr-2" />
              AI Report Generator
            </Button>
          </div>
        </div>

        {/* Report Builder */}
        <Tabs defaultValue="templates" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="templates">Report Templates</TabsTrigger>
            <TabsTrigger value="builder">Custom Builder</TabsTrigger>
            <TabsTrigger value="scheduled">Scheduled Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="templates" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Pre-built Report Templates</CardTitle>
                <CardDescription>Ready-to-use reports for common HR analytics needs</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {reportTemplates.map((template) => (
                  <div key={template.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{template.name}</h3>
                          <Badge className={getCategoryColor(template.category)}>{template.category}</Badge>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">{template.description}</p>
                        <div className="flex items-center space-x-4 text-sm text-slate-500 dark:text-slate-500">
                          <span className="flex items-center space-x-1">
                            <Calendar className="w-3 h-3" />
                            <span>{template.frequency}</span>
                          </span>
                          <span>Last generated: {new Date(template.lastGenerated).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-2">
                        {template.metrics.map((metric, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {metric.replace('-', ' ')}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-1" />
                          Preview
                        </Button>
                        <Button size="sm" className="bg-gradient-to-r from-blue-600 to-teal-600">
                          <Download className="w-4 h-4 mr-1" />
                          Generate
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="builder" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl">Custom Report Builder</CardTitle>
                    <CardDescription>Select metrics and configure your custom report</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label>Report Name</Label>
                        <Input placeholder="Enter report name..." />
                      </div>
                      <div className="space-y-2">
                        <Label>Report Type</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="dashboard">Dashboard</SelectItem>
                            <SelectItem value="detailed">Detailed Report</SelectItem>
                            <SelectItem value="summary">Executive Summary</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Frequency</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select frequency" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="weekly">Weekly</SelectItem>
                            <SelectItem value="monthly">Monthly</SelectItem>
                            <SelectItem value="quarterly">Quarterly</SelectItem>
                            <SelectItem value="annual">Annual</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-slate-900 dark:text-white">Select Metrics</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {availableMetrics.map((metric) => (
                          <div key={metric.id} className="flex items-center space-x-2">
                            <Checkbox 
                              id={metric.id}
                              checked={selectedMetrics.includes(metric.id)}
                              onCheckedChange={(checked) => {
                                if (checked) {
                                  setSelectedMetrics([...selectedMetrics, metric.id]);
                                } else {
                                  setSelectedMetrics(selectedMetrics.filter(m => m !== metric.id));
                                }
                              }}
                            />
                            <Label htmlFor={metric.id} className="text-sm">
                              {metric.name}
                              <span className="text-xs text-slate-500 dark:text-slate-400 ml-2">
                                ({metric.category})
                              </span>
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <Button className="bg-gradient-to-r from-blue-600 to-teal-600">
                        <FileText className="w-4 h-4 mr-2" />
                        Create Report
                      </Button>
                      <Button variant="outline">
                        <Eye className="w-4 h-4 mr-2" />
                        Preview
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Report Preview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-8">
                      <FileText className="w-12 h-12 text-slate-400 mx-auto mb-3" />
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        Select metrics to see report preview
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button variant="outline" className="w-full justify-start" size="sm">
                      <BarChart3 className="w-4 h-4 mr-2" />
                      Executive Dashboard
                    </Button>
                    <Button variant="outline" className="w-full justify-start" size="sm">
                      <Users className="w-4 h-4 mr-2" />
                      Headcount Report
                    </Button>
                    <Button variant="outline" className="w-full justify-start" size="sm">
                      <TrendingUp className="w-4 h-4 mr-2" />
                      Performance Analysis
                    </Button>
                    <Button variant="outline" className="w-full justify-start" size="sm">
                      <Star className="w-4 h-4 mr-2" />
                      Engagement Survey
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="scheduled" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Scheduled Reports</CardTitle>
                <CardDescription>Automated reports that run on schedule</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Clock className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Scheduled Reports</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-4">
                    Automated report scheduling and delivery system coming soon.
                  </p>
                  <Button variant="outline">
                    <Settings className="w-4 h-4 mr-2" />
                    Configure Scheduling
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