'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Download, Search, Filter, Calendar, DollarSign,
  FileText, Eye, Mail, Printer, Bot, BarChart3
} from 'lucide-react';

export default function PayslipsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('current');

  const payslips = [
    {
      id: 1,
      month: 'December 2024',
      period: 'Dec 1 - Dec 31, 2024',
      grossSalary: 8500,
      netSalary: 6800,
      deductions: 1700,
      status: 'processed',
      processedDate: '2024-12-31',
      payDate: '2025-01-05'
    },
    {
      id: 2,
      month: 'November 2024',
      period: 'Nov 1 - Nov 30, 2024',
      grossSalary: 8500,
      netSalary: 6850,
      deductions: 1650,
      status: 'paid',
      processedDate: '2024-11-30',
      payDate: '2024-12-05'
    },
    {
      id: 3,
      month: 'October 2024',
      period: 'Oct 1 - Oct 31, 2024',
      grossSalary: 8500,
      netSalary: 6820,
      deductions: 1680,
      status: 'paid',
      processedDate: '2024-10-31',
      payDate: '2024-11-05'
    },
    {
      id: 4,
      month: 'September 2024',
      period: 'Sep 1 - Sep 30, 2024',
      grossSalary: 8500,
      netSalary: 6790,
      deductions: 1710,
      status: 'paid',
      processedDate: '2024-09-30',
      payDate: '2024-10-05'
    }
  ];

  const ytdSummary = {
    totalGross: 102000,
    totalNet: 81600,
    totalDeductions: 20400,
    totalTax: 15300,
    totalBenefits: 5100
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'processed': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const filteredPayslips = payslips.filter(payslip =>
    payslip.month.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DashboardLayout userRole="employee">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">My Payslips</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              View and download your salary statements and tax documents
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button className="bg-gradient-to-r from-blue-600 to-teal-600">
              <Bot className="w-4 h-4 mr-2" />
              AI Salary Insights
            </Button>
            <Button variant="outline">
              <BarChart3 className="w-4 h-4 mr-2" />
              Tax Summary
            </Button>
          </div>
        </div>

        {/* Salary Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Current Salary</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">$6,800</p>
                  <p className="text-sm text-green-600 mt-1">Net pay</p>
                </div>
                <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full">
                  <DollarSign className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">YTD Gross</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">$102,000</p>
                  <p className="text-sm text-blue-600 mt-1">Before deductions</p>
                </div>
                <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
                  <BarChart3 className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">YTD Tax</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">$15,300</p>
                  <p className="text-sm text-orange-600 mt-1">Federal & State</p>
                </div>
                <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-full">
                  <FileText className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Benefits</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">$5,100</p>
                  <p className="text-sm text-purple-600 mt-1">YTD contributions</p>
                </div>
                <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full">
                  <Calendar className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="current">Current Year</TabsTrigger>
            <TabsTrigger value="archive">Archive</TabsTrigger>
          </TabsList>

          <TabsContent value="current" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                  <CardTitle className="text-xl">2024 Payslips</CardTitle>
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <Input
                        placeholder="Search by month..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 w-64"
                      />
                    </div>
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" />
                      Filter
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {filteredPayslips.map((payslip) => (
                  <div key={payslip.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-4">
                        <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
                          <FileText className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{payslip.month}</h3>
                          <p className="text-sm text-slate-600 dark:text-slate-400">{payslip.period}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={getStatusColor(payslip.status)}>
                          {payslip.status.charAt(0).toUpperCase() + payslip.status.slice(1)}
                        </Badge>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                          Pay Date: {new Date(payslip.payDate).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Gross Salary</p>
                        <p className="text-lg font-bold text-green-600">${payslip.grossSalary.toLocaleString()}</p>
                      </div>
                      <div className="text-center p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Deductions</p>
                        <p className="text-lg font-bold text-red-600">-${payslip.deductions.toLocaleString()}</p>
                      </div>
                      <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Net Salary</p>
                        <p className="text-lg font-bold text-blue-600">${payslip.netSalary.toLocaleString()}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-700">
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        Processed on {new Date(payslip.processedDate).toLocaleDateString()}
                      </p>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-1" />
                          View
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-1" />
                          Download
                        </Button>
                        <Button variant="outline" size="sm">
                          <Mail className="w-4 h-4 mr-1" />
                          Email
                        </Button>
                        <Button variant="outline" size="sm">
                          <Printer className="w-4 h-4 mr-1" />
                          Print
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="archive" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Previous Years</CardTitle>
                <CardDescription>Access payslips from previous tax years</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <FileText className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Archive Access</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-4">
                    Previous year payslips are available upon request.
                  </p>
                  <Button variant="outline">
                    Request Archive Access
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* YTD Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Year-to-Date Summary</CardTitle>
            <CardDescription>Your complete earnings and deductions for 2024</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              <div className="text-center p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Gross</p>
                <p className="text-xl font-bold text-slate-900 dark:text-white">${ytdSummary.totalGross.toLocaleString()}</p>
              </div>
              <div className="text-center p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Net</p>
                <p className="text-xl font-bold text-green-600">${ytdSummary.totalNet.toLocaleString()}</p>
              </div>
              <div className="text-center p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Deductions</p>
                <p className="text-xl font-bold text-red-600">${ytdSummary.totalDeductions.toLocaleString()}</p>
              </div>
              <div className="text-center p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Tax</p>
                <p className="text-xl font-bold text-orange-600">${ytdSummary.totalTax.toLocaleString()}</p>
              </div>
              <div className="text-center p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Benefits</p>
                <p className="text-xl font-bold text-purple-600">${ytdSummary.totalBenefits.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}