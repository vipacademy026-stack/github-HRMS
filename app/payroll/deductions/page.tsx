'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { 
  CreditCard, Plus, Edit, Eye, Search, Filter,
  Percent, DollarSign, Shield, Calculator, Bot,
  BarChart3, AlertCircle, CheckCircle
} from 'lucide-react';

export default function DeductionsPage() {
  const deductions = [
    {
      id: 1,
      name: 'Federal Income Tax',
      type: 'Tax',
      category: 'Mandatory',
      rate: 22,
      rateType: 'percentage',
      applicableEmployees: 1247,
      totalAmount: 1650000,
      status: 'active'
    },
    {
      id: 2,
      name: 'State Income Tax',
      type: 'Tax',
      category: 'Mandatory',
      rate: 8.5,
      rateType: 'percentage',
      applicableEmployees: 1247,
      totalAmount: 612000,
      status: 'active'
    },
    {
      id: 3,
      name: 'Social Security',
      type: 'Tax',
      category: 'Mandatory',
      rate: 6.2,
      rateType: 'percentage',
      applicableEmployees: 1247,
      totalAmount: 446000,
      status: 'active'
    },
    {
      id: 4,
      name: 'Health Insurance Premium',
      type: 'Benefit',
      category: 'Voluntary',
      rate: 250,
      rateType: 'fixed',
      applicableEmployees: 1089,
      totalAmount: 272250,
      status: 'active'
    },
    {
      id: 5,
      name: '401(k) Contribution',
      type: 'Benefit',
      category: 'Voluntary',
      rate: 6,
      rateType: 'percentage',
      applicableEmployees: 934,
      totalAmount: 378000,
      status: 'active'
    }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Mandatory': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'Voluntary': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Tax': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400';
      case 'Benefit': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  return (
    <DashboardLayout userRole="hr">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Payroll Deductions</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Configure and manage tax deductions, benefits, and other payroll deductions
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button className="bg-gradient-to-r from-blue-600 to-teal-600">
              <Plus className="w-4 h-4 mr-2" />
              Add Deduction
            </Button>
            <Button variant="outline">
              <Bot className="w-4 h-4 mr-2" />
              AI Tax Calculator
            </Button>
          </div>
        </div>

        {/* Deduction Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Deductions</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">$1.89M</p>
                </div>
                <CreditCard className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Tax Deductions</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">$2.71M</p>
                </div>
                <Shield className="w-8 h-8 text-red-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Benefit Deductions</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">$650K</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Active Rules</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{deductions.length}</p>
                </div>
                <Calculator className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Deductions List */}
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
              <CardTitle className="text-xl">Deduction Rules</CardTitle>
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input placeholder="Search deductions..." className="pl-10 w-64" />
                </div>
                <Button variant="outline" size="sm">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {deductions.map((deduction) => (
              <div key={deduction.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{deduction.name}</h3>
                      <Badge className={getCategoryColor(deduction.category)}>{deduction.category}</Badge>
                      <Badge className={getTypeColor(deduction.type)}>{deduction.type}</Badge>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-slate-600 dark:text-slate-400">
                      <span>{deduction.applicableEmployees.toLocaleString()} employees</span>
                      <span>Total: ${deduction.totalAmount.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-2 mb-2">
                      {deduction.rateType === 'percentage' ? (
                        <Percent className="w-4 h-4 text-slate-400" />
                      ) : (
                        <DollarSign className="w-4 h-4 text-slate-400" />
                      )}
                      <span className="text-lg font-bold text-slate-900 dark:text-white">
                        {deduction.rateType === 'percentage' ? `${deduction.rate}%` : `$${deduction.rate}`}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Label htmlFor={`active-${deduction.id}`} className="text-sm">Active</Label>
                      <Switch id={`active-${deduction.id}`} checked={deduction.status === 'active'} />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-700">
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Rate: {deduction.rateType === 'percentage' ? 'Percentage of gross salary' : 'Fixed amount per employee'}
                  </p>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4 mr-1" />
                      View Details
                    </Button>
                    <Button variant="outline" size="sm">
                      <Edit className="w-4 h-4 mr-1" />
                      Edit Rule
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}