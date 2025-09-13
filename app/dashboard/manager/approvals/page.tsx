'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Calendar, Clock, CheckCircle, XCircle, AlertCircle,
  User, MapPin, MessageSquare, Phone, Mail,
  Filter, Search, Eye, Bot, TrendingUp
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { leaveApi } from '@/lib/api';
import { useRealtime } from '@/hooks/use-realtime';
import { toast } from 'sonner';

export default function ManagerApprovalsPage() {
  const [activeTab, setActiveTab] = useState('pending');
  const [loading, setLoading] = useState(false);
  
  // Mock manager ID - in real app this would come from auth context
  const currentManagerId = 'mgr-001';
  
  // Real-time pending approvals
  const { data: pendingApprovals, loading: approvalsLoading } = useRealtime(
    'leave_requests',
    `status=eq.pending`,
    []
  );

  const handleApprove = async (requestId: string) => {
    setLoading(true);
    try {
      await leaveApi.approve(requestId, currentManagerId);
    } catch (error) {
      toast.error('Failed to approve request');
    } finally {
      setLoading(false);
    }
  };

  const handleReject = async (requestId: string) => {
    setLoading(true);
    try {
      await leaveApi.reject(requestId, currentManagerId);
    } catch (error) {
      toast.error('Failed to reject request');
    } finally {
      setLoading(false);
    }
  };

  const pendingApprovals = [
    {
      id: 1,
      employee: 'Sarah Johnson',
      employeeRole: 'Senior Software Engineer',
      type: 'Annual Leave',
      startDate: '2024-12-23',
      endDate: '2025-01-02',
      days: 7,
      reason: 'Christmas and New Year vacation with family',
      appliedOn: '2024-11-15',
      urgency: 'medium',
      coverageArranged: true,
      avatar: 'SJ'
    },
    {
      id: 2,
      employee: 'Alex Chen',
      employeeRole: 'Full Stack Developer',
      type: 'Training Budget',
      amount: '$2,500',
      course: 'AWS Solutions Architect Certification',
      reason: 'Professional development to enhance cloud architecture skills',
      appliedOn: '2024-12-10',
      urgency: 'low',
      avatar: 'AC'
    },
    {
      id: 3,
      employee: 'Maria Rodriguez',
      employeeRole: 'UI/UX Designer',
      type: 'Remote Work Extension',
      duration: '3 months',
      reason: 'Family care responsibilities requiring flexible location',
      appliedOn: '2024-12-08',
      urgency: 'high',
      avatar: 'MR'
    },
    {
      id: 4,
      employee: 'David Kim',
      employeeRole: 'DevOps Engineer',
      type: 'Sick Leave',
      startDate: '2024-12-17',
      endDate: '2024-12-19',
      days: 3,
      reason: 'Medical procedure and recovery',
      appliedOn: '2024-12-16',
      urgency: 'high',
      medicalCertificate: true,
      avatar: 'DK'
    }
  ];

  const recentDecisions = [
    {
      id: 1,
      employee: 'Lisa Wang',
      type: 'Personal Leave',
      decision: 'approved',
      decidedOn: '2024-12-12',
      days: 1,
      avatar: 'LW'
    },
    {
      id: 2,
      employee: 'James Wilson',
      type: 'Conference Attendance',
      decision: 'approved',
      decidedOn: '2024-12-11',
      amount: '$1,200',
      avatar: 'JW'
    },
    {
      id: 3,
      employee: 'Emma Davis',
      type: 'Annual Leave',
      decision: 'rejected',
      decidedOn: '2024-12-10',
      days: 5,
      avatar: 'ED'
    }
  ];

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'high': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getDecisionColor = (decision: string) => {
    switch (decision) {
      case 'approved': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'rejected': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Annual Leave':
      case 'Sick Leave':
      case 'Personal Leave':
        return <Calendar className="w-4 h-4" />;
      case 'Training Budget':
      case 'Conference Attendance':
        return <TrendingUp className="w-4 h-4" />;
      case 'Remote Work Extension':
        return <MapPin className="w-4 h-4" />;
      default:
        return <AlertCircle className="w-4 h-4" />;
    }
  };

  return (
    <DashboardLayout userRole="manager">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Leave & Request Approvals</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Review and manage team requests requiring your approval
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button className="bg-gradient-to-r from-blue-600 to-teal-600">
              <Bot className="w-4 h-4 mr-2" />
              AI Decision Helper
            </Button>
            <Button variant="outline">
              <TrendingUp className="w-4 h-4 mr-2" />
              Approval Analytics
            </Button>
          </div>
        </div>

        {/* Approval Overview Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Pending Approvals</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">7</p>
                  <p className="text-sm text-orange-600 mt-1">3 urgent</p>
                </div>
                <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-full">
                  <Clock className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Approved This Week</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">12</p>
                  <p className="text-sm text-green-600 mt-1">+3 vs last week</p>
                </div>
                <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Avg. Response Time</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">1.2d</p>
                  <p className="text-sm text-blue-600 mt-1">Within SLA</p>
                </div>
                <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
                  <TrendingUp className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Approval Rate</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">94%</p>
                  <p className="text-sm text-green-600 mt-1">High satisfaction</p>
                </div>
                <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full">
                  <CheckCircle className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="pending">Pending Approvals</TabsTrigger>
            <TabsTrigger value="history">Recent Decisions</TabsTrigger>
          </TabsList>

          {/* Pending Approvals Tab */}
          <TabsContent value="pending" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                  <CardTitle className="text-xl">Pending Approvals</CardTitle>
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
                {approvalsLoading ? (
                  <div className="text-center py-8">
                    <p className="text-slate-600 dark:text-slate-400">Loading approvals...</p>
                  </div>
                ) : pendingApprovals.length === 0 ? (
                  <div className="text-center py-8">
                    <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-3" />
                    <p className="text-slate-600 dark:text-slate-400">No pending approvals</p>
                  </div>
                ) : (
                  pendingApprovals.map((approval: any) => (
                  <div key={approval.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start space-x-4">
                        <Avatar className="w-12 h-12">
                          <AvatarImage src="" alt={approval.employee?.first_name} />
                          <AvatarFallback className="bg-gradient-to-r from-blue-600 to-teal-600 text-white">
                            {approval.employee?.first_name?.[0]}{approval.employee?.last_name?.[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                              {approval.employee?.first_name} {approval.employee?.last_name}
                            </h3>
                            <Badge className={getUrgencyColor('medium')}>
                              medium priority
                            </Badge>
                          </div>
                          <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">{approval.employee?.position}</p>
                          <div className="flex items-center space-x-2 mb-2">
                            {getTypeIcon(approval.type.replace('_', ' '))}
                            <span className="font-medium text-slate-900 dark:text-white">{approval.type.replace('_', ' ')}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          Applied {new Date(approval.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3 mb-4">
                      {/* Request Details */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                        {approval.start_date && (
                          <div>
                            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Duration</p>
                            <p className="text-sm text-slate-600 dark:text-slate-400">
                              {new Date(approval.start_date).toLocaleDateString()} - {new Date(approval.end_date).toLocaleDateString()}
                              {approval.days && ` (${approval.days} days)`}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Reason */}
                      {approval.reason && (
                        <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                          <div className="flex items-start space-x-2">
                            <MessageSquare className="w-4 h-4 text-slate-400 mt-0.5" />
                            <div>
                              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Reason:</p>
                              <p className="text-sm text-slate-600 dark:text-slate-400">{approval.reason}</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-700">
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-1" />
                          Details
                        </Button>
                        <Button variant="outline" size="sm">
                          <MessageSquare className="w-4 h-4 mr-1" />
                          Message
                        </Button>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                          <XCircle className="w-4 h-4 mr-1" />
                          <span onClick={() => handleReject(approval.id)}>Reject</span>
                        </Button>
                        <Button 
                          size="sm" 
                          className="bg-gradient-to-r from-green-600 to-emerald-600"
                          onClick={() => handleApprove(approval.id)}
                          disabled={loading}
                        >
                          <CheckCircle className="w-4 h-4 mr-1" />
                          {loading ? 'Processing...' : 'Approve'}
                        </Button>
                      </div>
                    </div>
                  </div>
                  ))
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Recent Decisions Tab */}
          <TabsContent value="history" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Recent Decisions</CardTitle>
                <CardDescription>Your recent approval decisions and their outcomes</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentDecisions.map((decision) => (
                  <div key={decision.id} className="flex items-center justify-between p-4 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src="" alt={decision.employee} />
                        <AvatarFallback className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                          {decision.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white">{decision.employee}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{decision.type}</p>
                        {decision.days && (
                          <p className="text-xs text-slate-500 dark:text-slate-500">{decision.days} days</p>
                        )}
                        {decision.amount && (
                          <p className="text-xs text-slate-500 dark:text-slate-500">{decision.amount}</p>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className={getDecisionColor(decision.decision)}>
                        {decision.decision.charAt(0).toUpperCase() + decision.decision.slice(1)}
                      </Badge>
                      <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">
                        {new Date(decision.decidedOn).toLocaleDateString()}
                      </p>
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