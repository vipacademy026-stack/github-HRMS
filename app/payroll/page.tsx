'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  DollarSign, Users, Calendar, TrendingUp, AlertCircle,
  CheckCircle, Clock, FileText, Calculator, Bot,
  BarChart3, CreditCard, Wallet, Building2
} from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';

export default function PayrollDashboard() {
  const router = useRouter();
  // Simulate user role - in real app this would come from auth context
  const userRole = 'manager'; // or 'hr' or 'finance'

  const payrollStats = {
    totalEmployees: 1247,
    monthlyPayroll: 8750000,
    pendingApprovals: 23,
    processedPayslips: 1224,
    avgSalary: 78500,
    totalDeductions: 1890000,
    totalReimbursements: 145000,
    payrollAccuracy: 99.8
  };

  const handleAIPayrollAssistant = () => {
    toast.info('AI Payroll Assistant activated');
  };

  const handleAnalytics = () => {
    router.push('/payroll/reports');
  };

  const handleQuickAction = (actionType: string) => {
    const actions = {
      'run-payroll': () => router.push('/payroll/run'),
      'view-payslips': () => router.push('/payroll/payslips'),
      'salary-structures': () => router.push('/payroll/structures'),
      'deductions': () => router.push('/payroll/deductions'),
      'reimbursements': () => router.push('/payroll/reimbursements'),
      'reports': () => router.push('/payroll/reports')
    };
    
    const action = actions[actionType as keyof typeof actions];
    if (action) action();
  };
  const quickActions = [
    {
      title: 'Run Payroll',
      description: 'Process monthly payroll for all employees',
      icon: Calculator,
      href: '/payroll/run',
      color: 'bg-blue-600',
      urgent: true
    },
    {
      title: 'View Payslips',
      description: 'Access and download employee payslips',
      icon: FileText,
      href: '/payroll/payslips',
      color: 'bg-green-600',
      urgent: false
    },
    {
      title: 'Salary Structures',
      description: 'Manage salary bands and compensation',
      icon: Building2,
      href: '/payroll/structures',
      color: 'bg-purple-600',
      urgent: false
    },
    {
      title: 'Deductions',
      description: 'Configure tax and benefit deductions',
      icon: CreditCard,
      href: '/payroll/deductions',
      color: 'bg-orange-600',
      urgent: false
    },
    {
      title: 'Reimbursements',
      description: 'Process expense reimbursements',
      icon: Wallet,
      href: '/payroll/reimbursements',
      color: 'bg-teal-600',
      urgent: false
    },
    {
      title: 'Reports',
      description: 'Generate payroll analytics and reports',
      icon: BarChart3,
      href: '/payroll/reports',
      color: 'bg-indigo-600',
      urgent: false
    }
  ];

  const recentActivity = [
    {
      action: 'Payroll processed',
      details: 'November 2024 payroll completed',
      time: '2 days ago',
      status: 'completed'
    },
    {
      action: 'Salary adjustment',
      details: '15 employees received merit increases',
      time: '1 week ago',
      status: 'completed'
    },
    {
      action: 'Reimbursement batch',
      details: '89 expense claims processed',
      time: '1 week ago',
      status: 'completed'
    }
  ];

  return (
    <DashboardLayout userRole={userRole as any}>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Payroll Dashboard</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Manage payroll processing, compensation, and employee payments
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button 
              className="bg-gradient-to-r from-blue-600 to-teal-600"
              onClick={handleAIPayrollAssistant}
            >
              <Bot className="w-4 h-4 mr-2" />
              AI Payroll Assistant
            </Button>
            <Button variant="outline" onClick={handleAnalytics}>
              <BarChart3 className="w-4 h-4 mr-2" />
              Analytics
            </Button>
          </div>
        </div>

        {/* Payroll Overview Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Employees</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{payrollStats.totalEmployees.toLocaleString()}</p>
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
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Monthly Payroll</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">${(payrollStats.monthlyPayroll / 1000000).toFixed(1)}M</p>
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
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Pending Approvals</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{payrollStats.pendingApprovals}</p>
                </div>
                <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-full">
                  <AlertCircle className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Accuracy Rate</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{payrollStats.payrollAccuracy}%</p>
                </div>
                <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full">
                  <CheckCircle className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Payroll Management</CardTitle>
            <CardDescription>Quick access to key payroll functions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {quickActions.map((action, index) => (
                <Card 
                  key={index} 
                  className="hover:shadow-md transition-all cursor-pointer border-l-4 border-l-transparent hover:border-l-blue-500"
                  onClick={() => handleQuickAction(action.href.split('/').pop() || '')}
                >
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-3">
                        <div className={`p-2 rounded-lg ${action.color}`}>
                          <action.icon className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h3 className="font-semibold text-slate-900 dark:text-white">{action.title}</h3>
                            {action.urgent && (
                              <Badge variant="destructive" className="text-xs">Urgent</Badge>
                            )}
                          </div>
                          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{action.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{activity.action}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">{activity.details}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">This Month</span>
                <span className="font-semibold text-slate-900 dark:text-white">$8.75M</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">YTD Total</span>
                <span className="font-semibold text-slate-900 dark:text-white">$98.2M</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">Tax Withheld</span>
                <span className="font-semibold text-slate-900 dark:text-white">$1.89M</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">Benefits Cost</span>
                <span className="font-semibold text-slate-900 dark:text-white">$1.2M</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}