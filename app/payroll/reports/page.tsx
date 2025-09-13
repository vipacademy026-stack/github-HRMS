'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { 
  BarChart3, Download, Calendar as CalendarIcon, Filter,
  FileText, TrendingUp, DollarSign, Users, Bot,
  Eye, Share, Printer, RefreshCw
} from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

export default function PayrollReportsPage() {
  const router = useRouter();
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();
  const [reportConfig, setReportConfig] = useState({
    type: '',
    department: ''
  });

  const reportTemplates = [
    {
      id: 1,
      name: 'Monthly Payroll Summary',
      description: 'Complete payroll breakdown by department and employee',
      category: 'Standard',
      frequency: 'Monthly',
      lastGenerated: '2024-12-01',
      size: '2.4 MB'
    },
    {
      id: 2,
      name: 'Tax Withholding Report',
      description: 'Federal and state tax deductions summary',
      category: 'Compliance',
      frequency: 'Monthly',
      lastGenerated: '2024-12-01',
      size: '1.8 MB'
    },
    {
      id: 3,
      name: 'Benefits Deduction Report',
      description: 'Health insurance, 401k, and other benefit deductions',
      category: 'Benefits',
      frequency: 'Monthly',
      lastGenerated: '2024-12-01',
      size: '1.2 MB'
    },
    {
      id: 4,
      name: 'Year-End Tax Summary',
      description: 'Annual tax summary for W-2 preparation',
      category: 'Compliance',
      frequency: 'Annual',
      lastGenerated: '2023-12-31',
      size: '5.6 MB'
    }
  ];

  const handleAIReportBuilder = () => {
    toast.info('AI Report Builder activated - analyzing your data...');
  };

  const handleRefreshData = () => {
    toast.success('Data refreshed successfully');
  };

  const handleQuickReport = (reportName: string) => {
    toast.success(`Generating ${reportName}...`);
    setTimeout(() => {
      toast.success(`${reportName} generated and ready for download`);
    }, 2000);
  };

  const handleGenerateCustomReport = () => {
    if (!reportConfig.type) {
      toast.error('Please select a report type');
      return;
    }
    
    toast.success('Generating custom report...');
    setTimeout(() => {
      toast.success('Custom report generated successfully');
    }, 2500);
  };

  const handlePreviewTemplate = (templateName: string) => {
    toast.info(`Opening preview for ${templateName}...`);
  };

  const handleDownloadTemplate = (templateName: string) => {
    toast.success(`Downloading ${templateName}...`);
  };

  const handleGenerateTemplate = (templateName: string) => {
    toast.success(`Generating ${templateName}...`);
    setTimeout(() => {
      toast.success(`${templateName} generated successfully`);
    }, 2000);
  };
  const quickReports = [
    { name: 'Current Month Summary', icon: BarChart3, color: 'bg-blue-600' },
    { name: 'Department Breakdown', icon: Users, color: 'bg-green-600' },
    { name: 'Tax Summary', icon: FileText, color: 'bg-orange-600' },
    { name: 'Cost Analysis', icon: TrendingUp, color: 'bg-purple-600' }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Standard': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'Compliance': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'Benefits': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  return (
    <DashboardLayout userRole="hr">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Payroll Reports</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Generate comprehensive payroll analytics and compliance reports
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button 
              className="bg-gradient-to-r from-blue-600 to-teal-600"
              onClick={handleAIReportBuilder}
            >
              <Bot className="w-4 h-4 mr-2" />
              AI Report Builder
            </Button>
            <Button variant="outline" onClick={handleRefreshData}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh Data
            </Button>
          </div>
        </div>

        {/* Quick Report Generation */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Quick Reports</CardTitle>
            <CardDescription>Generate commonly used payroll reports instantly</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {quickReports.map((report, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="h-20 flex flex-col items-center justify-center space-y-2 hover:shadow-md transition-shadow"
                  onClick={() => handleQuickReport(report.name)}
                >
                  <div className={`p-2 ${report.color} rounded-lg`}>
                    <report.icon className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-sm font-medium">{report.name}</span>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Custom Report Builder */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Custom Report Builder</CardTitle>
            <CardDescription>Create custom reports with specific date ranges and filters</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Report Type</label>
                <Select onValueChange={(value) => setReportConfig(prev => ({ ...prev, type: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="payroll">Payroll Summary</SelectItem>
                    <SelectItem value="tax">Tax Report</SelectItem>
                    <SelectItem value="benefits">Benefits Report</SelectItem>
                    <SelectItem value="custom">Custom Report</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Start Date</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !startDate && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {startDate ? format(startDate, "PPP") : "Pick date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={startDate}
                      onSelect={setStartDate}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">End Date</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !endDate && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {endDate ? format(endDate, "PPP") : "Pick date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={endDate}
                      onSelect={setEndDate}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Department</label>
                <Select onValueChange={(value) => setReportConfig(prev => ({ ...prev, department: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="All departments" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Departments</SelectItem>
                    <SelectItem value="engineering">Engineering</SelectItem>
                    <SelectItem value="sales">Sales</SelectItem>
                    <SelectItem value="marketing">Marketing</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button 
              className="bg-gradient-to-r from-blue-600 to-teal-600"
              onClick={handleGenerateCustomReport}
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              Generate Custom Report
            </Button>
          </CardContent>
        </Card>

        {/* Report Templates */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Report Templates</CardTitle>
            <CardDescription>Pre-configured reports for common payroll analysis</CardDescription>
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
                    <p className="text-sm text-slate-600 dark:text-slate-400">{template.description}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-slate-600 dark:text-slate-400">
                    <span>Frequency: {template.frequency}</span>
                    <span>Last generated: {new Date(template.lastGenerated).toLocaleDateString()}</span>
                    <span>Size: {template.size}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handlePreviewTemplate(template.name)}
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      Preview
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleDownloadTemplate(template.name)}
                    >
                      <Download className="w-4 h-4 mr-1" />
                      Download
                    </Button>
                    <Button 
                      size="sm" 
                      className="bg-gradient-to-r from-blue-600 to-teal-600"
                      onClick={() => handleGenerateTemplate(template.name)}
                    >
                      <RefreshCw className="w-4 h-4 mr-1" />
                      Generate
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