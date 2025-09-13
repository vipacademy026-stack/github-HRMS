'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Calendar as CalendarIcon, Plus, Clock, CheckCircle, 
  XCircle, AlertCircle, Plane, Car, Home, Heart,
  User, MapPin, MessageSquare
} from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { leaveApi } from '@/lib/api';
import { useRealtime } from '@/hooks/use-realtime';

export default function LeavePage() {
  const router = useRouter();
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();
  const [showNewRequest, setShowNewRequest] = useState(false);
  const [leaveRequest, setLeaveRequest] = useState({
    type: '',
    reason: '',
    emergencyContact: ''
  });

  // Mock employee ID - in real app this would come from auth context
  const currentEmployeeId = 'emp-001';
  
  // Real-time leave data
  const { data: leaveHistory, loading: leaveLoading } = useRealtime(
    'leave_requests',
    `employee_id=eq.${currentEmployeeId}`,
    []
  );
  const [loading, setLoading] = useState(false);

  const leaveBalance = {
    annual: { available: 18, used: 7, total: 25 },
    sick: { available: 10, used: 2, total: 12 },
    personal: { available: 5, used: 1, total: 6 },
    maternity: { available: 12, used: 0, total: 12 }
  };

  const handleSubmitRequest = async () => {
    if (!startDate || !endDate || !leaveRequest.type) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    setLoading(true);
    
    try {
      const days = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) + 1;
      
      await leaveApi.create({
        employee_id: currentEmployeeId,
        type: leaveRequest.type,
        start_date: startDate.toISOString().split('T')[0],
        end_date: endDate.toISOString().split('T')[0],
        days,
        reason: leaveRequest.reason || null,
        emergency_contact: leaveRequest.emergencyContact || null,
        status: 'pending'
      });
      
      // Reset form
      setStartDate(undefined);
      setEndDate(undefined);
      setLeaveRequest({ type: '', reason: '', emergencyContact: '' });
      
    } catch (error) {
      toast.error('Failed to submit leave request');
      console.error('Leave request error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitRequestOld = () => {
    if (!startDate || !endDate || !leaveRequest.type) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    const days = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    toast.success(`Leave request submitted for ${days} days from ${format(startDate, 'MMM dd')} to ${format(endDate, 'MMM dd')}`);
    
    // Reset form
    setStartDate(undefined);
    setEndDate(undefined);
    setLeaveRequest({ type: '', reason: '', emergencyContact: '' });
  };
  const getLeaveIcon = (type: string) => {
    switch (type) {
      case 'Annual Leave': return <Plane className="w-4 h-4" />;
      case 'Sick Leave': return <Heart className="w-4 h-4" />;
      case 'Personal Leave': return <User className="w-4 h-4" />;
      default: return <CalendarIcon className="w-4 h-4" />;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'pending': return <Clock className="w-4 h-4 text-orange-600" />;
      case 'rejected': return <XCircle className="w-4 h-4 text-red-600" />;
      default: return <AlertCircle className="w-4 h-4 text-gray-600" />;
    }
  };

  return (
    <DashboardLayout userRole="employee">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Leave Management</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Manage your time off and leave requests
            </p>
          </div>
          <Button 
            onClick={() => setShowNewRequest(true)}
            className="bg-gradient-to-r from-blue-600 to-teal-600 mt-4 lg:mt-0"
          >
            <Plus className="w-4 h-4 mr-2" />
            Request Leave
          </Button>
        </div>

        {/* Leave Balance Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.entries(leaveBalance).map(([key, balance]) => (
            <Card key={key} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-slate-900 dark:text-white capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()} Leave
                  </h3>
                  {key === 'annual' && <Plane className="w-5 h-5 text-blue-600" />}
                  {key === 'sick' && <Heart className="w-5 h-5 text-red-600" />}
                  {key === 'personal' && <User className="w-5 h-5 text-purple-600" />}
                  {key === 'maternity' && <Home className="w-5 h-5 text-pink-600" />}
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600 dark:text-slate-400">Available</span>
                    <span className="font-medium text-green-600">{balance.available} days</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600 dark:text-slate-400">Used</span>
                    <span className="font-medium text-slate-900 dark:text-white">{balance.used} days</span>
                  </div>
                  <div className="flex justify-between text-sm border-t pt-2">
                    <span className="font-medium text-slate-900 dark:text-white">Total</span>
                    <span className="font-medium text-slate-900 dark:text-white">{balance.total} days</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Leave History */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Leave History</CardTitle>
                <CardDescription>Your recent and upcoming leave requests</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {leaveLoading ? (
                  <div className="text-center py-8">
                    <p className="text-slate-600 dark:text-slate-400">Loading leave history...</p>
                  </div>
                ) : leaveHistory.length === 0 ? (
                  <div className="text-center py-8">
                    <Calendar className="w-12 h-12 text-slate-400 mx-auto mb-3" />
                    <p className="text-slate-600 dark:text-slate-400">No leave requests found</p>
                  </div>
                ) : (
                  leaveHistory.map((leave: any) => (
                    <div key={leave.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        {getLeaveIcon(leave.type)}
                        <div>
                          <h4 className="font-semibold text-slate-900 dark:text-white">{leave.type.replace('_', ' ')}</h4>
                          <p className="text-sm text-slate-600 dark:text-slate-400">
                            {format(new Date(leave.start_date), 'MMM dd')} - {format(new Date(leave.end_date), 'MMM dd, yyyy')}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Badge variant={leave.status === 'approved' ? 'default' : leave.status === 'pending' ? 'secondary' : 'destructive'}>
                          {leave.status.charAt(0).toUpperCase() + leave.status.slice(1)}
                        </Badge>
                        {getStatusIcon(leave.status)}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600 dark:text-slate-400">Duration:</span>
                        <span className="font-medium text-slate-900 dark:text-white">{leave.days} day{leave.days > 1 ? 's' : ''}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600 dark:text-slate-400">Applied on:</span>
                        <span className="font-medium text-slate-900 dark:text-white">
                          {format(new Date(leave.created_at), 'MMM dd, yyyy')}
                        </span>
                      </div>
                      {leave.reason && (
                        <div className="mt-3 p-3 bg-slate-50 dark:bg-slate-800 rounded-md">
                          <div className="flex items-start space-x-2">
                            <MessageSquare className="w-4 h-4 text-slate-400 mt-0.5" />
                            <div>
                              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Reason:</p>
                              <p className="text-sm text-slate-600 dark:text-slate-400">{leave.reason}</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  ))
                )}
              </CardContent>
            </Card>
          </div>

          {/* New Leave Request Form */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Request</CardTitle>
                <CardDescription>Submit a new leave request</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="leave-type">Leave Type</Label>
                  <Select onValueChange={(value) => setLeaveRequest(prev => ({ ...prev, type: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select leave type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="annual">Annual Leave</SelectItem>
                      <SelectItem value="sick">Sick Leave</SelectItem>
                      <SelectItem value="personal">Personal Leave</SelectItem>
                      <SelectItem value="maternity">Maternity Leave</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label>Start Date</Label>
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
                    <Label>End Date</Label>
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
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reason">Reason (Optional)</Label>
                  <Textarea
                    id="reason"
                    placeholder="Briefly describe the reason for your leave..."
                    value={leaveRequest.reason}
                    onChange={(e) => setLeaveRequest(prev => ({ ...prev, reason: e.target.value }))}
                    className="resize-none"
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="emergency-contact">Emergency Contact</Label>
                  <Input
                    id="emergency-contact"
                    placeholder="Name and phone number"
                    value={leaveRequest.emergencyContact}
                    onChange={(e) => setLeaveRequest(prev => ({ ...prev, emergencyContact: e.target.value }))}
                  />
                </div>

                <Button 
                  className="w-full bg-gradient-to-r from-blue-600 to-teal-600"
                  onClick={handleSubmitRequest}
                  disabled={loading}
                >
                  {loading ? 'Submitting...' : 'Submit Request'}
                </Button>
              </CardContent>
            </Card>

            {/* Team Calendar */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <MapPin className="w-5 h-5 mr-2 text-purple-600" />
                  Team Calendar
                </CardTitle>
                <CardDescription>Who's out this week</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { name: 'Alex Chen', status: 'On Leave', dates: 'Dec 18-20', type: 'Annual' },
                  { name: 'Maria Rodriguez', status: 'Remote', dates: 'Dec 19', type: 'Work from Home' },
                  { name: 'David Kim', status: 'Sick Leave', dates: 'Dec 17-18', type: 'Sick' }
                ].map((teammate, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">{teammate.name}</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{teammate.dates}</p>
                    </div>
                    <Badge variant={teammate.type === 'Sick' ? 'destructive' : 'secondary'}>
                      {teammate.type}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}