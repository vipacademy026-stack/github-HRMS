'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Wallet, Plus, Eye, CheckCircle, XCircle, Clock,
  Search, Filter, Download, DollarSign, FileText,
  Car, Plane, Coffee, Laptop, Bot, BarChart3
} from 'lucide-react';

export default function ReimbursementsPage() {
  const [activeTab, setActiveTab] = useState('pending');

  const reimbursements = [
    {
      id: 1,
      employee: 'Sarah Johnson',
      employeeRole: 'Senior Software Engineer',
      avatar: 'SJ',
      type: 'Travel',
      description: 'Client meeting in New York - flights and accommodation',
      amount: 1250,
      submittedDate: '2024-12-10',
      status: 'pending',
      receipts: 3,
      category: 'Business Travel'
    },
    {
      id: 2,
      employee: 'Alex Chen',
      employeeRole: 'Full Stack Developer',
      avatar: 'AC',
      type: 'Equipment',
      description: 'MacBook Pro 16" for development work',
      amount: 2499,
      submittedDate: '2024-12-08',
      status: 'approved',
      receipts: 1,
      category: 'Equipment'
    },
    {
      id: 3,
      employee: 'Maria Rodriguez',
      employeeRole: 'UI/UX Designer',
      avatar: 'MR',
      type: 'Training',
      description: 'UX Design Conference 2024 registration and travel',
      amount: 850,
      submittedDate: '2024-12-07',
      status: 'pending',
      receipts: 2,
      category: 'Professional Development'
    },
    {
      id: 4,
      employee: 'David Kim',
      employeeRole: 'DevOps Engineer',
      avatar: 'DK',
      type: 'Meals',
      description: 'Client dinner and team lunch expenses',
      amount: 180,
      submittedDate: '2024-12-06',
      status: 'rejected',
      receipts: 4,
      category: 'Meals & Entertainment'
    }
  ];

  const reimbursementStats = {
    totalPending: 15,
    totalAmount: 45600,
    avgProcessingTime: 2.5,
    approvalRate: 94
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'rejected': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'paid': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Travel': return <Plane className="w-4 h-4" />;
      case 'Equipment': return <Laptop className="w-4 h-4" />;
      case 'Training': return <FileText className="w-4 h-4" />;
      case 'Meals': return <Coffee className="w-4 h-4" />;
      case 'Transport': return <Car className="w-4 h-4" />;
      default: return <Wallet className="w-4 h-4" />;
    }
  };

  return (
    <DashboardLayout userRole="hr">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Expense Reimbursements</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Process and manage employee expense reimbursement requests
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button className="bg-gradient-to-r from-blue-600 to-teal-600">
              <Bot className="w-4 h-4 mr-2" />
              AI Expense Analyzer
            </Button>
            <Button variant="outline">
              <BarChart3 className="w-4 h-4 mr-2" />
              Expense Reports
            </Button>
          </div>
        </div>

        {/* Reimbursement Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Pending Requests</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{reimbursementStats.totalPending}</p>
                </div>
                <Clock className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Amount</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">${reimbursementStats.totalAmount.toLocaleString()}</p>
                </div>
                <DollarSign className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Avg Processing</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{reimbursementStats.avgProcessingTime}d</p>
                </div>
                <Clock className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Approval Rate</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{reimbursementStats.approvalRate}%</p>
                </div>
                <CheckCircle className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="pending">Pending</TabsTrigger>
            <TabsTrigger value="approved">Approved</TabsTrigger>
            <TabsTrigger value="rejected">Rejected</TabsTrigger>
            <TabsTrigger value="paid">Paid</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                  <CardTitle className="text-xl capitalize">{activeTab} Reimbursements</CardTitle>
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <Input placeholder="Search requests..." className="pl-10 w-64" />
                    </div>
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" />
                      Filter
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {reimbursements
                  .filter(r => activeTab === 'pending' ? r.status === 'pending' : 
                              activeTab === 'approved' ? r.status === 'approved' :
                              activeTab === 'rejected' ? r.status === 'rejected' :
                              r.status === 'paid')
                  .map((reimbursement) => (
                    <div key={reimbursement.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-start space-x-4">
                          <Avatar className="w-12 h-12">
                            <AvatarImage src="" alt={reimbursement.employee} />
                            <AvatarFallback className="bg-gradient-to-r from-blue-600 to-teal-600 text-white">
                              {reimbursement.avatar}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{reimbursement.employee}</h3>
                            <p className="text-sm text-slate-600 dark:text-slate-400">{reimbursement.employeeRole}</p>
                            <div className="flex items-center space-x-2 mt-1">
                              {getTypeIcon(reimbursement.type)}
                              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{reimbursement.category}</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-slate-900 dark:text-white">${reimbursement.amount.toLocaleString()}</p>
                          <Badge className={getStatusColor(reimbursement.status)}>
                            {reimbursement.status.charAt(0).toUpperCase() + reimbursement.status.slice(1)}
                          </Badge>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                          <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Description:</p>
                          <p className="text-sm text-slate-600 dark:text-slate-400">{reimbursement.description}</p>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4 text-sm text-slate-600 dark:text-slate-400">
                            <span>Submitted: {new Date(reimbursement.submittedDate).toLocaleDateString()}</span>
                            <span>{reimbursement.receipts} receipt{reimbursement.receipts > 1 ? 's' : ''}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Button variant="outline" size="sm">
                              <Eye className="w-4 h-4 mr-1" />
                              View
                            </Button>
                            <Button variant="outline" size="sm">
                              <Download className="w-4 h-4 mr-1" />
                              Receipts
                            </Button>
                            {reimbursement.status === 'pending' && (
                              <>
                                <Button size="sm" className="bg-gradient-to-r from-green-600 to-emerald-600">
                                  <CheckCircle className="w-4 h-4 mr-1" />
                                  Approve
                                </Button>
                                <Button variant="outline" size="sm" className="text-red-600">
                                  <XCircle className="w-4 h-4 mr-1" />
                                  Reject
                                </Button>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}