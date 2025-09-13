'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Building2, Plus, Edit, Eye, Search, Filter,
  DollarSign, TrendingUp, Users, Bot, BarChart3
} from 'lucide-react';

export default function SalaryStructuresPage() {
  const [activeTab, setActiveTab] = useState('bands');

  const salaryBands = [
    {
      id: 1,
      level: 'L1 - Junior',
      department: 'Engineering',
      minSalary: 65000,
      maxSalary: 85000,
      midpoint: 75000,
      employees: 45,
      lastUpdated: '2024-01-15'
    },
    {
      id: 2,
      level: 'L2 - Mid-level',
      department: 'Engineering',
      minSalary: 85000,
      maxSalary: 110000,
      midpoint: 97500,
      employees: 78,
      lastUpdated: '2024-01-15'
    },
    {
      id: 3,
      level: 'L3 - Senior',
      department: 'Engineering',
      minSalary: 110000,
      maxSalary: 140000,
      midpoint: 125000,
      employees: 56,
      lastUpdated: '2024-01-15'
    },
    {
      id: 4,
      level: 'L4 - Staff',
      department: 'Engineering',
      minSalary: 140000,
      maxSalary: 180000,
      midpoint: 160000,
      employees: 23,
      lastUpdated: '2024-01-15'
    }
  ];

  return (
    <DashboardLayout userRole="hr">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Salary Structures</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Manage compensation bands, salary ranges, and pay equity
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button className="bg-gradient-to-r from-blue-600 to-teal-600">
              <Plus className="w-4 h-4 mr-2" />
              New Salary Band
            </Button>
            <Button variant="outline">
              <Bot className="w-4 h-4 mr-2" />
              AI Market Analysis
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Salary Bands</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{salaryBands.length}</p>
                </div>
                <Building2 className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Employees Covered</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">
                    {salaryBands.reduce((acc, band) => acc + band.employees, 0)}
                  </p>
                </div>
                <Users className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Avg Salary</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">$97.5K</p>
                </div>
                <DollarSign className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Pay Equity Score</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">94%</p>
                </div>
                <TrendingUp className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="bands">Salary Bands</TabsTrigger>
            <TabsTrigger value="equity">Pay Equity</TabsTrigger>
            <TabsTrigger value="market">Market Analysis</TabsTrigger>
          </TabsList>

          <TabsContent value="bands" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                  <CardTitle className="text-xl">Engineering Salary Bands</CardTitle>
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <Input placeholder="Search bands..." className="pl-10 w-64" />
                    </div>
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" />
                      Filter
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {salaryBands.map((band) => (
                  <div key={band.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{band.level}</h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{band.department} Department</p>
                      </div>
                      <Badge variant="secondary">{band.employees} employees</Badge>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Minimum</p>
                        <p className="text-lg font-bold text-green-600">${band.minSalary.toLocaleString()}</p>
                      </div>
                      <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Midpoint</p>
                        <p className="text-lg font-bold text-blue-600">${band.midpoint.toLocaleString()}</p>
                      </div>
                      <div className="text-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Maximum</p>
                        <p className="text-lg font-bold text-purple-600">${band.maxSalary.toLocaleString()}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        Last updated: {new Date(band.lastUpdated).toLocaleDateString()}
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
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="equity" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Pay Equity Analysis</CardTitle>
                <CardDescription>Monitor and ensure fair compensation across all demographics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <BarChart3 className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Pay Equity Dashboard</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-4">
                    Comprehensive pay equity analysis and reporting tools coming soon.
                  </p>
                  <Button variant="outline">
                    Request Early Access
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="market" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Market Analysis</CardTitle>
                <CardDescription>Compare your salary structures with market benchmarks</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <TrendingUp className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Market Benchmarking</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-4">
                    AI-powered market analysis and salary benchmarking tools coming soon.
                  </p>
                  <Button variant="outline">
                    <Bot className="w-4 h-4 mr-2" />
                    Get Market Insights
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