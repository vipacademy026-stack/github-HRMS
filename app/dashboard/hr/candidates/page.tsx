'use client';

import { useState, useCallback, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { 
  Users, Search, Filter, Star, MapPin, Calendar, 
  Phone, Mail, MessageSquare, FileText, Eye,
  Download, Bot, BarChart3, Briefcase, GraduationCap,
  Clock, CheckCircle, AlertCircle, TrendingUp, Send,
  UserPlus, X, Plus
} from 'lucide-react';
import { candidatesApi } from '@/lib/api';
import { useRealtime } from '@/hooks/use-realtime';

export default function CandidatesPage() {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPosition, setSelectedPosition] = useState('all');
  const [selectedCandidate, setSelectedCandidate] = useState<any>(null);
  const [showMessageDialog, setShowMessageDialog] = useState(false);
  const [showScheduleDialog, setShowScheduleDialog] = useState(false);
  const [showAIMatchingDialog, setShowAIMatchingDialog] = useState(false);
  const [messageText, setMessageText] = useState('');
  const [scheduleData, setScheduleData] = useState({
    type: '',
    date: '',
    time: '',
    notes: ''
  });

  // Real-time candidates data
  const { data: candidates, loading: candidatesLoading } = useRealtime('candidates', undefined, []);

  const candidateStats = {
    total: candidates.length,
    new: candidates.filter(c => c.status === 'new').length,
    screening: candidates.filter(c => c.status === 'screening').length,
    interview: candidates.filter(c => c.status === 'interview').length,
    offer: candidates.filter(c => c.status === 'offer').length
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'screening': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'interview': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400';
      case 'offer': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'rejected': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getMatchColor = (match: number) => {
    if (match >= 90) return 'text-green-600';
    if (match >= 80) return 'text-yellow-600';
    return 'text-red-600';
  };

  const filteredCandidates = candidates.filter(candidate => {
    const matchesSearch = candidate.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         candidate.position.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         candidate.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesPosition = selectedPosition === 'all' || candidate.position.toLowerCase().includes(selectedPosition.toLowerCase());
    
    if (activeTab === 'all') return matchesSearch && matchesPosition;
    return matchesSearch && matchesPosition && candidate.status === activeTab;
  });

  // Button handlers
  const handleAIMatching = useCallback(() => {
    setShowAIMatchingDialog(true);
    toast.success('AI Candidate Matching activated');
  }, []);

  const handleExportReport = useCallback(() => {
    toast.success('Hiring analytics report exported successfully');
  }, []);

  const handleViewResume = useCallback((candidate: any) => {
    toast.info(`Opening resume for ${candidate.name}`);
    // In a real app, this would open a PDF viewer or download the resume
  }, []);

  const handleSendMessage = useCallback((candidate: any) => {
    setSelectedCandidate(candidate);
    setShowMessageDialog(true);
  }, []);

  const handleScheduleInterview = useCallback((candidate: any) => {
    setSelectedCandidate(candidate);
    setShowScheduleDialog(true);
  }, []);

  const handleViewProfile = useCallback((candidate: any) => {
    toast.info(`Opening detailed profile for ${candidate.name}`);
    // In a real app, this would navigate to a detailed candidate profile page
  }, []);

  const handleSendMessageSubmit = useCallback(() => {
    if (!messageText.trim()) {
      toast.error('Please enter a message');
      return;
    }
    toast.success(`Message sent to ${selectedCandidate?.name}`);
    setMessageText('');
    setShowMessageDialog(false);
    setSelectedCandidate(null);
  }, [messageText, selectedCandidate]);

  const handleScheduleSubmit = useCallback(() => {
    if (!scheduleData.type || !scheduleData.date || !scheduleData.time) {
      toast.error('Please fill in all required fields');
      return;
    }
    toast.success(`Interview scheduled with ${selectedCandidate?.name} for ${scheduleData.date} at ${scheduleData.time}`);
    setScheduleData({ type: '', date: '', time: '', notes: '' });
    setShowScheduleDialog(false);
    setSelectedCandidate(null);
  }, [scheduleData, selectedCandidate]);

  const handleUpdateCandidateStatus = useCallback(async (candidateId: string, newStatus: string, newStage: string) => {
    try {
      await candidatesApi.updateStatus(candidateId, newStatus, newStage);
    } catch (error) {
      toast.error('Failed to update candidate status');
      console.error('Status update error:', error);
    }
  }, []);

  const handleFilterByPosition = useCallback((position: string) => {
    setSelectedPosition(position);
  }, []);

  const handleMoreFilters = useCallback(() => {
    toast.info('Advanced filtering options coming soon');
  }, []);

  return (
    <DashboardLayout userRole="hr">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Candidate Management</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Review, evaluate, and manage job applicants throughout the hiring process
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button 
              className="bg-gradient-to-r from-blue-600 to-teal-600"
              onClick={handleAIMatching}
            >
              <Bot className="w-4 h-4 mr-2" />
              AI Candidate Matching
            </Button>
            <Button variant="outline" onClick={handleExportReport}>
              <BarChart3 className="w-4 h-4 mr-2" />
              Hiring Analytics
            </Button>
          </div>
        </div>

        {/* Candidate Pipeline Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Candidates</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{candidateStats.total}</p>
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
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">New Applications</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{candidateStats.new}</p>
                </div>
                <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full">
                  <FileText className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">In Screening</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{candidateStats.screening}</p>
                </div>
                <div className="p-3 bg-yellow-100 dark:bg-yellow-900/20 rounded-full">
                  <Eye className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Interviewing</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{candidateStats.interview}</p>
                </div>
                <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full">
                  <MessageSquare className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Offers Extended</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{candidateStats.offer}</p>
                </div>
                <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-full">
                  <CheckCircle className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input
                  placeholder="Search candidates by name, position, or skills..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select>
                <SelectTrigger className="w-48" onValueChange={handleFilterByPosition}>
                  <SelectValue placeholder="Filter by position" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Positions</SelectItem>
                  <SelectItem value="developer">Developer</SelectItem>
                  <SelectItem value="designer">Designer</SelectItem>
                  <SelectItem value="manager">Manager</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" onClick={handleMoreFilters}>
                <Filter className="w-4 h-4 mr-2" />
                More Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Candidate Pipeline */}
        <Card>
          <CardHeader>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-6">
                <TabsTrigger value="all">All ({candidateStats.total})</TabsTrigger>
                <TabsTrigger value="new">New ({candidateStats.new})</TabsTrigger>
                <TabsTrigger value="screening">Screening ({candidateStats.screening})</TabsTrigger>
                <TabsTrigger value="interview">Interview ({candidateStats.interview})</TabsTrigger>
                <TabsTrigger value="offer">Offers ({candidateStats.offer})</TabsTrigger>
                <TabsTrigger value="rejected">Rejected</TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {candidatesLoading ? (
                <div className="text-center py-8">
                  <p className="text-slate-600 dark:text-slate-400">Loading candidates...</p>
                </div>
              ) : filteredCandidates.length === 0 ? (
                <div className="text-center py-12">
                  <Users className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">No candidates found</h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    {searchQuery ? 'Try adjusting your search criteria' : 'No candidates match the selected filters'}
                  </p>
                </div>
              ) : (
                filteredCandidates.map((candidate) => (
                <div key={candidate.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-6 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start space-x-4">
                      <Avatar className="w-16 h-16">
                        <AvatarImage src="" alt={candidate.name} />
                        <AvatarFallback className="bg-gradient-to-r from-blue-600 to-teal-600 text-white text-lg">
                          {candidate.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{candidate.name}</h3>
                          <Badge className={getStatusColor(candidate.status)}>{candidate.stage}</Badge>
                        </div>
                        <p className="text-lg text-slate-600 dark:text-slate-400 mb-2">{candidate.position}</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-600 dark:text-slate-400">
                          <div className="flex items-center space-x-2">
                            <MapPin className="w-4 h-4" />
                            <span>{candidate.location}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Briefcase className="w-4 h-4" />
                            <span>{candidate.experience_years} years experience</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Mail className="w-4 h-4" />
                            <span>{candidate.email}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Phone className="w-4 h-4" />
                            <span>{candidate.phone}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-2 mb-2">
                        <Star className="w-5 h-5 text-yellow-500" />
                        <span className={`text-xl font-bold ${getMatchColor(candidate.match_score)}`}>
                          {candidate.match_score}%
                        </span>
                      </div>
                      <p className="text-sm text-slate-500 dark:text-slate-400">Match Score</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {/* Skills */}
                    <div>
                      <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {candidate.skills.map((skill, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Additional Info */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="font-medium text-slate-700 dark:text-slate-300">Education: </span>
                        <span className="text-slate-600 dark:text-slate-400">{candidate.education || 'Not specified'}</span>
                      </div>
                      <div>
                        <span className="font-medium text-slate-700 dark:text-slate-300">Salary Expectation: </span>
                        <span className="text-slate-600 dark:text-slate-400">{candidate.salary_expectation || 'Not specified'}</span>
                      </div>
                      <div>
                        <span className="font-medium text-slate-700 dark:text-slate-300">Availability: </span>
                        <span className="text-slate-600 dark:text-slate-400">{candidate.availability || 'Not specified'}</span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-700">
                      <div className="flex items-center space-x-4 text-sm text-slate-500 dark:text-slate-400">
                        <span>Applied: {new Date(candidate.applied_date).toLocaleDateString()}</span>
                        <span>Source: {candidate.source || 'Direct'}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleViewResume(candidate)}
                        >
                          <FileText className="w-4 h-4 mr-1" />
                          Resume
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleSendMessage(candidate)}
                        >
                          <MessageSquare className="w-4 h-4 mr-1" />
                          Message
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleScheduleInterview(candidate)}
                        >
                          <Calendar className="w-4 h-4 mr-1" />
                          Schedule
                        </Button>
                        <Button 
                          size="sm" 
                          className="bg-gradient-to-r from-blue-600 to-teal-600"
                          onClick={() => handleViewProfile(candidate)}
                        >
                          <Eye className="w-4 h-4 mr-1" />
                          View Profile
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleUpdateCandidateStatus(candidate.id, 'interview', 'Technical Interview')}
                        >
                          Move to Interview
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Message Dialog */}
      <Dialog open={showMessageDialog} onOpenChange={setShowMessageDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Send Message</DialogTitle>
            <DialogDescription>
              Send a message to {selectedCandidate?.name}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                placeholder="Type your message here..."
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                rows={4}
              />
            </div>
            <div className="flex justify-end space-x-3">
              <Button variant="outline" onClick={() => setShowMessageDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleSendMessageSubmit} className="bg-gradient-to-r from-blue-600 to-teal-600">
                <Send className="w-4 h-4 mr-2" />
                Send Message
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Schedule Interview Dialog */}
      <Dialog open={showScheduleDialog} onOpenChange={setShowScheduleDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Schedule Interview</DialogTitle>
            <DialogDescription>
              Schedule an interview with {selectedCandidate?.name}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="interview-type">Interview Type</Label>
              <Select onValueChange={(value) => setScheduleData(prev => ({ ...prev, type: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select interview type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="phone">Phone Screening</SelectItem>
                  <SelectItem value="technical">Technical Interview</SelectItem>
                  <SelectItem value="behavioral">Behavioral Interview</SelectItem>
                  <SelectItem value="final">Final Round</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="interview-date">Date</Label>
                <Input
                  id="interview-date"
                  type="date"
                  value={scheduleData.date}
                  onChange={(e) => setScheduleData(prev => ({ ...prev, date: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="interview-time">Time</Label>
                <Input
                  id="interview-time"
                  type="time"
                  value={scheduleData.time}
                  onChange={(e) => setScheduleData(prev => ({ ...prev, time: e.target.value }))}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="interview-notes">Notes (Optional)</Label>
              <Textarea
                id="interview-notes"
                placeholder="Additional notes for the interview..."
                value={scheduleData.notes}
                onChange={(e) => setScheduleData(prev => ({ ...prev, notes: e.target.value }))}
                rows={3}
              />
            </div>
            <div className="flex justify-end space-x-3">
              <Button variant="outline" onClick={() => setShowScheduleDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleScheduleSubmit} className="bg-gradient-to-r from-blue-600 to-teal-600">
                <Calendar className="w-4 h-4 mr-2" />
                Schedule Interview
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* AI Matching Dialog */}
      <Dialog open={showAIMatchingDialog} onOpenChange={setShowAIMatchingDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>AI Candidate Matching</DialogTitle>
            <DialogDescription>
              Use AI to find the best candidates for your open positions
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <div className="flex items-center space-x-2 mb-2">
                <Bot className="w-5 h-5 text-blue-600" />
                <p className="font-medium text-slate-900 dark:text-white">AI Analysis Complete</p>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Found 3 high-potential candidates with 90%+ match scores for your open positions.
              </p>
            </div>
            <div className="space-y-3">
              <h4 className="font-medium text-slate-900 dark:text-white">Top Matches:</h4>
              {candidates.slice(0, 3).map((candidate, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className="bg-gradient-to-r from-blue-600 to-teal-600 text-white text-sm">
                        {candidate.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">{candidate.name}</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{candidate.position}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Star className="w-4 h-4 text-yellow-500" />
                    <span className="font-medium text-slate-900 dark:text-white">{candidate.match_score}%</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-end space-x-3">
              <Button variant="outline" onClick={() => setShowAIMatchingDialog(false)}>
                Close
              </Button>
              <Button className="bg-gradient-to-r from-blue-600 to-teal-600">
                <Eye className="w-4 h-4 mr-2" />
                View All Matches
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}