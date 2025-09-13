'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Play, Pause, CheckCircle, AlertTriangle, Clock,
  Users, DollarSign, FileText, Calculator, Bot,
  Download, Eye, RefreshCw, Shield
} from 'lucide-react';
import { toast } from 'sonner';

export default function RunPayrollPage() {
  const router = useRouter();
  const [payrollStatus, setPayrollStatus] = useState('ready'); // ready, running, completed, error
  const [progress, setProgress] = useState(0);

  const payrollData = {
    totalEmployees: 1247,
    eligibleEmployees: 1224,
    excludedEmployees: 23,
    totalGross: 8750000,
    totalDeductions: 1890000,
    totalNet: 7005000,
    estimatedTime: '45 minutes'
  };

  const payrollSteps = [
    { step: 'Validate employee data', status: 'completed', duration: '2 min' },
    { step: 'Calculate gross salaries', status: 'completed', duration: '5 min' },
    { step: 'Process deductions', status: 'completed', duration: '8 min' },
    { step: 'Calculate taxes', status: 'running', duration: '12 min' },
    { step: 'Generate payslips', status: 'pending', duration: '10 min' },
    { step: 'Final validation', status: 'pending', duration: '5 min' },
    { step: 'Send notifications', status: 'pending', duration: '3 min' }
  ];

  const handleAIPayrollAssistant = () => {
    toast.info('AI Payroll Assistant activated');
  };

  const handleComplianceCheck = () => {
    toast.success('Compliance check passed - all requirements met');
  };

  const handleStartPayroll = () => {
    setPayrollStatus('running');
    setProgress(0);
    toast.success('Payroll processing started');
    
    // Simulate progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setPayrollStatus('completed');
          toast.success('Payroll processing completed successfully');
          return 100;
        }
        return prev + 10;
      });
    }, 1000);
  };

  const handlePauseProcessing = () => {
    setPayrollStatus('ready');
    toast.info('Payroll processing paused');
  };

  const handlePreviewResults = () => {
    toast.info('Opening payroll preview...');
  };

  const handleDownloadPreview = () => {
    toast.success('Payroll preview downloaded');
  };

  const handlePayrollReport = () => {
    router.push('/payroll/reports');
  };

  const handleAuditTrail = () => {
    toast.info('Opening audit trail...');
  };
  const getStepIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'running': return <RefreshCw className="w-5 h-5 text-blue-600 animate-spin" />;
      case 'pending': return <Clock className="w-5 h-5 text-slate-400" />;
      default: return <AlertTriangle className="w-5 h-5 text-red-600" />;
    }
  };

  const getStepColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800';
      case 'running': return 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800';
      case 'pending': return 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700';
      default: return 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800';
    }
  };

  return (
    <DashboardLayout userRole="hr">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Run Payroll</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Process monthly payroll for December 2024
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
            <Button variant="outline" onClick={handleComplianceCheck}>
              <Shield className="w-4 h-4 mr-2" />
              Compliance Check
            </Button>
          </div>
        </div>

        {/* Payroll Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Eligible Employees</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{payrollData.eligibleEmployees.toLocaleString()}</p>
                </div>
                <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Gross</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">${(payrollData.totalGross / 1000000).toFixed(2)}M</p>
                </div>
                <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full">
                  <DollarSign className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Deductions</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">${(payrollData.totalDeductions / 1000000).toFixed(2)}M</p>
                </div>
                <div className="p-3 bg-red-100 dark:bg-red-900/20 rounded-full">
                  <Calculator className="w-6 h-6 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Net Payroll</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">${(payrollData.totalNet / 1000000).toFixed(2)}M</p>
                </div>
                <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full">
                  <FileText className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Payroll Processing */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Processing Status */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Payroll Processing Status</CardTitle>
                <CardDescription>December 2024 payroll run progress</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {payrollStatus === 'ready' && (
                  <Alert>
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>
                      Ready to process December 2024 payroll. Estimated processing time: {payrollData.estimatedTime}
                    </AlertDescription>
                  </Alert>
                )}

                <div className="space-y-4">
                  {payrollSteps.map((step, index) => (
                    <div key={index} className={`flex items-center space-x-4 p-4 rounded-lg border ${getStepColor(step.status)}`}>
                      {getStepIcon(step.status)}
                      <div className="flex-1">
                        <p className="font-medium text-slate-900 dark:text-white">{step.step}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">Est. {step.duration}</p>
                      </div>
                      <Badge variant={step.status === 'completed' ? 'default' : 'secondary'}>
                        {step.status}
                      </Badge>
                    </div>
                  ))}
                </div>

                {payrollStatus === 'running' && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600 dark:text-slate-400">Overall Progress</span>
                      <span className="font-medium text-slate-900 dark:text-white">{progress}%</span>
                    </div>
                    <Progress value={progress} className="h-3" />
                  </div>
                )}

                <div className="flex items-center space-x-3">
                  {payrollStatus === 'ready' && (
                    <Button 
                      className="bg-gradient-to-r from-green-600 to-emerald-600"
                      onClick={handleStartPayroll}
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Start Payroll Run
                    </Button>
                  )}
                  {payrollStatus === 'running' && (
                    <Button variant="outline" onClick={handlePauseProcessing}>
                      <Pause className="w-4 h-4 mr-2" />
                      Pause Processing
                    </Button>
                  )}
                  <Button variant="outline" onClick={handlePreviewResults}>
                    <Eye className="w-4 h-4 mr-2" />
                    Preview Results
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Pre-run Checklist */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Pre-run Checklist</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { item: 'Employee data validated', checked: true },
                  { item: 'Attendance records updated', checked: true },
                  { item: 'Salary changes approved', checked: true },
                  { item: 'Deduction rules configured', checked: true },
                  { item: 'Bank details verified', checked: false },
                  { item: 'Compliance check passed', checked: false }
                ].map((check, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    {check.checked ? (
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    ) : (
                      <div className="w-4 h-4 border-2 border-slate-300 dark:border-slate-600 rounded-full" />
                    )}
                    <span className={`text-sm ${check.checked ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'}`}>
                      {check.item}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full justify-start" 
                  size="sm"
                  onClick={handleDownloadPreview}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Preview
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start" 
                  size="sm"
                  onClick={handlePayrollReport}
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Payroll Report
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start" 
                  size="sm"
                  onClick={handleAuditTrail}
                >
                  <Shield className="w-4 h-4 mr-2" />
                  Audit Trail
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}