'use client';

import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { 
  Target, Plus, Calendar as CalendarIcon, TrendingUp, 
  CheckCircle, Clock, AlertTriangle, Star, Bot,
  Edit, Trash2, Users, Flag, Zap
} from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { goalsApi } from '@/lib/api';
import { useRealtime } from '@/hooks/use-realtime';
import { toast } from 'sonner';
import { goalsApi } from '@/lib/api';
import { useRealtime } from '@/hooks/use-realtime';

export default function GoalsPage() {
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [showNewGoal, setShowNewGoal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [newGoalData, setNewGoalData] = useState({
    title: '',
    category: '',
    description: '',
    priority: '',
    startDate: new Date(),
    dueDate: new Date()
  });

  // Mock employee ID - in real app this would come from auth context
  const currentEmployeeId = 'emp-001';

  // Real-time goals data
  const { data: goals, loading: goalsLoading } = useRealtime(
    'goals',
    `employee_id=eq.${currentEmployeeId}`,
    []
  );

  const handleCreateGoal = async () => {
    if (!newGoalData.title || !newGoalData.category || !newGoalData.description) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    setLoading(true);
    
    try {
      await goalsApi.create({
        employee_id: currentEmployeeId,
        title: newGoalData.title,
        description: newGoalData.description,
        category: newGoalData.category,
        priority: newGoalData.priority || 'medium',
        start_date: newGoalData.startDate.toISOString().split('T')[0],
        due_date: newGoalData.dueDate.toISOString().split('T')[0],
        progress: 0,
        status: 'not_started'
      });
      
      setShowNewGoal(false);
      setNewGoalData({
        title: '',
        category: '',
        description: '',
        priority: '',
        startDate: new Date(),
        dueDate: new Date()
      });
      
    } catch (error) {
      toast.error('Failed to create goal');
      console.error('Goal creation error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProgress = async (goalId: string, newProgress: number) => {
    try {
      await goalsApi.updateProgress(goalId, newProgress);
    } catch (error) {
      toast.error('Failed to update progress');
      console.error('Progress update error:', error);
    }
  };

  const handleDeleteGoal = async (goalId: string) => {
    try {
      await goalsApi.delete(goalId);
    } catch (error) {
      toast.error('Failed to delete goal');
      console.error('Goal deletion error:', error);
    }
  };

  const handleAISuggestions = () => {
    toast.info('AI is analyzing your profile to suggest relevant goals...');
    setTimeout(() => {
      toast.success('3 AI-suggested goals added to your recommendations');
    }, 2000);
  };

  const handleGetAIRecommendations = () => {
    toast.info('Generating personalized goal recommendations...');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'in-progress': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'overdue': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Technical': return <Zap className="w-4 h-4" />;
      case 'Learning': return <Star className="w-4 h-4" />;
      case 'Leadership': return <Users className="w-4 h-4" />;
      default: return <Target className="w-4 h-4" />;
    }
  };

  return (
    <DashboardLayout userRole="employee">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Goals & Performance</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Track your objectives and measure progress toward career milestones
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button 
              onClick={() => setShowNewGoal(true)}
              className="bg-gradient-to-r from-blue-600 to-teal-600"
            >
              <Plus className="w-4 h-4 mr-2" />
              New Goal
            </Button>
            <Button variant="outline" onClick={handleAISuggestions}>
              <Bot className="w-4 h-4 mr-2" />
              AI Suggestions
            </Button>
          </div>
        </div>

        {/* Goal Overview Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Goals</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">4</p>
                </div>
                <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
                  <Target className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Completed</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">1</p>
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
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">In Progress</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">3</p>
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
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Avg. Progress</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">71%</p>
                </div>
                <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full">
                  <TrendingUp className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Goals List */}
          <div className="lg:col-span-2 space-y-6">
            {goalsLoading ? (
              <div className="text-center py-8">
                <p className="text-slate-600 dark:text-slate-400">Loading goals...</p>
              </div>
            ) : goals.length === 0 ? (
              <div className="text-center py-8">
                <Target className="w-12 h-12 text-slate-400 mx-auto mb-3" />
                <p className="text-slate-600 dark:text-slate-400">No goals found. Create your first goal to get started!</p>
              </div>
            ) : (
              goals.map((goal: any) => (
              <Card key={goal.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        {getCategoryIcon(goal.category)}
                        <CardTitle className="text-lg">{goal.title}</CardTitle>
                      </div>
                      <CardDescription className="text-sm">
                        {goal.description}
                      </CardDescription>
                    </div>
                    <div className="flex items-center space-x-2 ml-4">
                      <Badge className={getPriorityColor(goal.priority)}>
                        {goal.priority}
                      </Badge>
                      <Badge className={getStatusColor(goal.status)}>
                        {goal.status.replace('-', ' ')}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600 dark:text-slate-400">Overall Progress</span>
                      <span className="font-medium text-slate-900 dark:text-white">{goal.progress}%</span>
                    </div>
                    <Progress value={goal.progress} className="h-3" />
                  </div>

                  {/* Milestones */}
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium text-slate-900 dark:text-white">Milestones</h4>
                    <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        Milestone tracking coming soon with detailed progress breakdown
                      </p>
                    </div>
                  </div>

                  {/* Timeline */}
                  <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400 pt-4 border-t">
                    <div className="flex items-center space-x-4">
                      <span>Started: {format(new Date(goal.start_date), 'MMM dd, yyyy')}</span>
                      <span>Due: {format(new Date(goal.due_date), 'MMM dd, yyyy')}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleUpdateProgress(goal.id, Math.min(goal.progress + 10, 100))}
                      >
                        <TrendingUp className="w-4 h-4 mr-1" />
                        +10%
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleDeleteGoal(goal.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Target className="w-4 h-4 mr-1" />
                        Delete
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
              ))
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* AI Goal Insights */}
            <Card className="border-2 border-green-200 dark:border-green-800 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/50 dark:to-emerald-950/50">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center text-lg">
                  <Bot className="w-5 h-5 mr-2 text-green-600" />
                  AI Goal Insights
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-3 bg-white/60 dark:bg-slate-800/60 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <TrendingUp className="w-4 h-4 text-blue-600" />
                    <p className="text-sm font-medium text-slate-900 dark:text-white">Progress Trend</p>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    You're tracking 15% ahead of schedule on technical goals. Great momentum!
                  </p>
                </div>
                <div className="p-3 bg-white/60 dark:bg-slate-800/60 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Star className="w-4 h-4 text-yellow-600" />
                    <p className="text-sm font-medium text-slate-900 dark:text-white">Suggested Goal</p>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Consider adding "System Design Mastery" to complement your AWS certification.
                  </p>
                </div>
                <Button size="sm" variant="outline" className="w-full" onClick={handleGetAIRecommendations}>
                  Get AI Recommendations
                </Button>
              </CardContent>
            </Card>

            {/* Goal Categories */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Goal Categories</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { category: 'Technical', count: 2, color: 'bg-blue-500', icon: Zap },
                  { category: 'Learning', count: 1, color: 'bg-purple-500', icon: Star },
                  { category: 'Leadership', count: 1, color: 'bg-green-500', icon: Users }
                ].map((cat, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 ${cat.color.replace('500', '100')} dark:${cat.color.replace('500', '900/30')} rounded-full`}>
                        <cat.icon className={`w-4 h-4 ${cat.color.replace('bg-', 'text-')}`} />
                      </div>
                      <span className="font-medium text-slate-900 dark:text-white">{cat.category}</span>
                    </div>
                    <Badge variant="secondary">{cat.count}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  {
                    action: 'Milestone completed',
                    goal: 'React Native Migration',
                    time: '2 hours ago',
                    icon: CheckCircle,
                    color: 'text-green-600'
                  },
                  {
                    action: 'Progress updated',
                    goal: 'AWS Certification',
                    time: '1 day ago',
                    icon: TrendingUp,
                    color: 'text-blue-600'
                  },
                  {
                    action: 'New goal created',
                    goal: 'Mentorship Program',
                    time: '3 days ago',
                    icon: Plus,
                    color: 'text-purple-600'
                  }
                ].map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <activity.icon className={`w-4 h-4 mt-0.5 ${activity.color}`} />
                    <div className="flex-1">
                      <p className="text-sm text-slate-900 dark:text-white">
                        <span className="font-medium">{activity.action}</span> - {activity.goal}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* New Goal Dialog */}
        <Dialog open={showNewGoal} onOpenChange={setShowNewGoal}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Goal</DialogTitle>
              <DialogDescription>
                Set a new objective to track your professional development and achievements.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-6 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="goal-title">Goal Title</Label>
                  <Input 
                    id="goal-title" 
                    placeholder="Enter goal title..."
                    value={newGoalData.title}
                    onChange={(e) => setNewGoalData(prev => ({ ...prev, title: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="goal-category">Category</Label>
                  <Select onValueChange={(value) => setNewGoalData(prev => ({ ...prev, category: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="technical">Technical</SelectItem>
                      <SelectItem value="learning">Learning</SelectItem>
                      <SelectItem value="leadership">Leadership</SelectItem>
                      <SelectItem value="personal">Personal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="goal-description">Description</Label>
                <Textarea 
                  id="goal-description" 
                  placeholder="Describe your goal and what you want to achieve..."
                  value={newGoalData.description}
                  onChange={(e) => setNewGoalData(prev => ({ ...prev, description: e.target.value }))}
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="goal-priority">Priority</Label>
                  <Select onValueChange={(value) => setNewGoalData(prev => ({ ...prev, priority: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Start Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !selectedDate && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {selectedDate ? format(selectedDate, "PPP") : "Select date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="space-y-2">
                  <Label>Due Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-left font-normal text-muted-foreground"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        Select date
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button variant="outline" onClick={() => setShowNewGoal(false)}>
                  Cancel
                </Button>
                <Button 
                  className="bg-gradient-to-r from-blue-600 to-teal-600"
                  onClick={handleCreateGoal}
                  disabled={loading}
                >
                  {loading ? 'Creating...' : 'Create Goal'}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}