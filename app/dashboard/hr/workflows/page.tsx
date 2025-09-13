'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { 
  Settings, Play, Pause, Plus, Eye, Edit,
  GitBranch, Clock, CheckCircle, Users,
  Bot, BarChart3, Zap, Target
} from 'lucide-react';
import { toast } from 'sonner';

export default function WorkflowsPage() {
  const router = useRouter();
  const [workflowStates, setWorkflowStates] = useState(
    workflows.reduce((acc, workflow) => ({
      ...acc,
      [workflow.id]: workflow.status === 'active'
    }), {} as Record<number, boolean>)
  );

  const workflows = [
    {
      id: 1,
      name: 'Employee Onboarding',
      description: 'Automated onboarding process for new hires',
      status: 'active',
      triggers: 3,
      steps: 12,
      completionRate: 94,
      avgDuration: '3.2 days',
      lastRun: '2024-12-18'
    },
    {
      id: 2,
      name: 'Leave Approval Process',
      description: 'Multi-step approval workflow for leave requests',
      status: 'active',
      triggers: 2,
      steps: 5,
      completionRate: 98,
      avgDuration: '1.5 days',
      lastRun: '2024-12-20'
    },
    {
      id: 3,
      name: 'Performance Review Cycle',
      description: 'Quarterly performance review automation',
      status: 'paused',
      triggers: 1,
      steps: 8,
      completionRate: 87,
      avgDuration: '14 days',
      lastRun: '2024-11-30'
    },
    {
      id: 4,
      name: 'Exit Interview Process',
      description: 'Structured exit interview and offboarding',
      status: 'active',
      triggers: 1,
      steps: 6,
      completionRate: 91,
      avgDuration: '2 days',
      lastRun: '2024-12-15'
    }
  ];

  const handleCreateWorkflow = () => {
    toast.info('Workflow builder coming soon');
  };

  const handleAIWorkflowBuilder = () => {
    toast.info('AI Workflow Builder activated - analyzing your processes...');
  };

  const handleToggleWorkflow = (workflowId: number, currentStatus: boolean) => {
    setWorkflowStates(prev => ({
      ...prev,
      [workflowId]: !currentStatus
    }));
    
    const workflow = workflows.find(w => w.id === workflowId);
    toast.success(`${workflow?.name} ${!currentStatus ? 'activated' : 'paused'}`);
  };

  const handleViewWorkflow = (workflowName: string) => {
    toast.info(`Opening ${workflowName} details...`);
  };

  const handleEditWorkflow = (workflowName: string) => {
    toast.info(`Editing ${workflowName}...`);
  };

  const handleWorkflowAnalytics = (workflowName: string) => {
    toast.info(`Opening analytics for ${workflowName}...`);
  };
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'paused': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'inactive': return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  return (
    <DashboardLayout userRole="hr">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Workflow Automation</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Design and manage automated HR processes and workflows
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button 
              className="bg-gradient-to-r from-blue-600 to-teal-600"
              onClick={handleCreateWorkflow}
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Workflow
            </Button>
            <Button variant="outline" onClick={handleAIWorkflowBuilder}>
              <Bot className="w-4 h-4 mr-2" />
              AI Workflow Builder
            </Button>
          </div>
        </div>

        {/* Workflow Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Active Workflows</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">
                    {workflows.filter(w => w.status === 'active').length}
                  </p>
                </div>
                <Settings className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Avg Completion</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">
                    {Math.round(workflows.reduce((acc, w) => acc + w.completionRate, 0) / workflows.length)}%
                  </p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Steps</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">
                    {workflows.reduce((acc, w) => acc + w.steps, 0)}
                  </p>
                </div>
                <GitBranch className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Time Saved</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">156h</p>
                </div>
                <Clock className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Workflows List */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">HR Workflows</CardTitle>
            <CardDescription>Manage and monitor your automated HR processes</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {workflows.map((workflow) => (
              <div key={workflow.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{workflow.name}</h3>
                      <Badge className={getStatusColor(workflow.status)}>
                        {workflow.status.charAt(0).toUpperCase() + workflow.status.slice(1)}
                      </Badge>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">{workflow.description}</p>
                    <div className="flex items-center space-x-6 text-sm text-slate-500 dark:text-slate-500">
                      <span className="flex items-center space-x-1">
                        <Zap className="w-3 h-3" />
                        <span>{workflow.triggers} triggers</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <GitBranch className="w-3 h-3" />
                        <span>{workflow.steps} steps</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>Avg: {workflow.avgDuration}</span>
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-slate-900 dark:text-white">{workflow.completionRate}%</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Success rate</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-700">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <Label htmlFor={`workflow-${workflow.id}`} className="text-sm">Active</Label>
                      <Switch 
                        id={`workflow-${workflow.id}`} 
                        checked={workflowStates[workflow.id]} 
                        onCheckedChange={(checked) => handleToggleWorkflow(workflow.id, workflowStates[workflow.id])}
                      />
                    </div>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      Last run: {new Date(workflow.lastRun).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleViewWorkflow(workflow.name)}
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      View
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleEditWorkflow(workflow.name)}
                    >
                      <Edit className="w-4 h-4 mr-1" />
                      Edit
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleWorkflowAnalytics(workflow.name)}
                    >
                      <BarChart3 className="w-4 h-4 mr-1" />
                      Analytics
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