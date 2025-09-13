'use client';

import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  BarChart3, TrendingUp, TrendingDown, Users, 
  Globe, Building2, Clock, Target, Bot,
  Download, Eye, Filter, Calendar, Award
} from 'lucide-react';

export default function WorkforceAnalyticsPage() {
  const analyticsData = {
    totalEmployees: 1247,
    newHires: 45,
    attritionRate: 3.2,
    avgTenure: 3.8,
    diversityScore: 78,
    engagementScore: 4.2
  };

  const departmentData = [
    { name: 'Engineering', employees: 456, growth: 12, attrition: 2.8 },
    { name: 'Sales & Marketing', employees: 278, growth: 8, attrition: 4.1 },
    { name: 'Operations', employees: 198, growth: 5, attrition: 2.9 },
    { name: 'Product', employees: 156, growth: 15, attrition: 3.5 },
    { name: 'HR & Admin', employees: 89, growth: 3, attrition: 1.8 },
    { name: 'Finance', employees: 70, growth: 2, attrition: 2.1 }
  ];

  const locationData = [
    { location: 'San Francisco, US', employees: 487, flag: '🇺🇸' },
    { location: 'London, UK', employees: 298, flag: '🇬🇧' },
    { location: 'Toronto, CA', employees: 234, flag: '🇨🇦' },
    { location: 'Berlin, DE', employees: 156, flag: '🇩🇪' },
    { location: 'Sydney, AU', employees: 72, flag: '🇦🇺' }
  ];

  return (
    <DashboardLayout userRole="hr">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Workforce Analytics</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Comprehensive insights into your organization's workforce trends and metrics
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button className="bg-gradient-to-r from-blue-600 to-teal-600">
              <Bot className="w-4 h-4 mr-2" />
              AI Analytics
            </Button>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{analyticsData.totalEmployees.toLocaleString()}</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">Total Employees</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{analyticsData.newHires}</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">New Hires (YTD)</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <TrendingDown className="w-8 h-8 text-red-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{analyticsData.attritionRate}%</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">Attrition Rate</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <Clock className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{analyticsData.avgTenure}y</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">Avg Tenure</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <Globe className="w-8 h-8 text-teal-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{analyticsData.diversityScore}%</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">Diversity Score</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <Award className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{analyticsData.engagementScore}/5</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">Engagement</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Analytics Tabs */}
        <Tabs defaultValue="departments" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="departments">Departments</TabsTrigger>
            <TabsTrigger value="locations">Locations</TabsTrigger>
            <TabsTrigger value="trends">Trends</TabsTrigger>
            <TabsTrigger value="diversity">Diversity</TabsTrigger>
          </TabsList>

          <TabsContent value="departments" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Department Analytics</CardTitle>
                <CardDescription>Employee distribution and growth metrics by department</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {departmentData.map((dept, index) => (
                  <div key={index} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{dept.name}</h3>
                      <Badge variant="secondary">{dept.employees} employees</Badge>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Headcount</p>
                        <p className="text-lg font-bold text-blue-600">{dept.employees}</p>
                      </div>
                      <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Growth</p>
                        <p className="text-lg font-bold text-green-600">+{dept.growth}%</p>
                      </div>
                      <div className="text-center p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Attrition</p>
                        <p className="text-lg font-bold text-orange-600">{dept.attrition}%</p>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="locations" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Global Workforce Distribution</CardTitle>
                <CardDescription>Employee distribution across global offices</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {locationData.map((location, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-slate-200 dark:border-slate-700 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <span className="text-2xl">{location.flag}</span>
                      <div>
                        <p className="font-semibold text-slate-900 dark:text-white">{location.location}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{location.employees} employees</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-slate-900 dark:text-white">
                        {Math.round((location.employees / analyticsData.totalEmployees) * 100)}%
                      </p>
                      <Progress 
                        value={(location.employees / analyticsData.totalEmployees) * 100} 
                        className="w-24 h-2 mt-1" 
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="trends" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Workforce Trends</CardTitle>
                <CardDescription>Historical trends and predictive analytics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <BarChart3 className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Advanced Trends Analysis</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-4">
                    Detailed trend analysis and predictive workforce modeling coming soon.
                  </p>
                  <Button variant="outline">
                    <Bot className="w-4 h-4 mr-2" />
                    Get AI Predictions
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="diversity" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Diversity & Inclusion Metrics</CardTitle>
                <CardDescription>Track diversity goals and inclusion initiatives</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Globe className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">D&I Analytics Dashboard</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-4">
                    Comprehensive diversity and inclusion analytics and reporting tools coming soon.
                  </p>
                  <Button variant="outline">
                    <Award className="w-4 h-4 mr-2" />
                    View D&I Report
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