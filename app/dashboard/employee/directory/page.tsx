'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Users, Search, Filter, MapPin, Phone, Mail, 
  MessageSquare, Calendar, Building2, User,
  Briefcase, Clock, Bot, BarChart3
} from 'lucide-react';

export default function EmployeeDirectoryPage() {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const employees = [
    {
      id: 1,
      name: 'Sarah Johnson',
      position: 'Senior Software Engineer',
      department: 'Engineering',
      location: 'San Francisco, CA',
      email: 'sarah.johnson@company.com',
      phone: '+1 (555) 123-4567',
      avatar: 'SJ',
      status: 'online',
      team: 'Frontend Team',
      manager: 'Michael Chen',
      joinDate: '2022-03-15'
    },
    {
      id: 2,
      name: 'Alex Chen',
      position: 'Full Stack Developer',
      department: 'Engineering',
      location: 'Seattle, WA',
      email: 'alex.chen@company.com',
      phone: '+1 (555) 234-5678',
      avatar: 'AC',
      status: 'online',
      team: 'Backend Team',
      manager: 'Michael Chen',
      joinDate: '2021-08-22'
    },
    {
      id: 3,
      name: 'Maria Rodriguez',
      position: 'UI/UX Designer',
      department: 'Design',
      location: 'Austin, TX',
      email: 'maria.rodriguez@company.com',
      phone: '+1 (555) 345-6789',
      avatar: 'MR',
      status: 'away',
      team: 'Design Team',
      manager: 'Emily Davis',
      joinDate: '2023-01-10'
    },
    {
      id: 4,
      name: 'David Kim',
      position: 'DevOps Engineer',
      department: 'Engineering',
      location: 'Remote',
      email: 'david.kim@company.com',
      phone: '+1 (555) 456-7890',
      avatar: 'DK',
      status: 'offline',
      team: 'Infrastructure Team',
      manager: 'Michael Chen',
      joinDate: '2022-11-03'
    },
    {
      id: 5,
      name: 'Lisa Wang',
      position: 'Product Manager',
      department: 'Product',
      location: 'New York, NY',
      email: 'lisa.wang@company.com',
      phone: '+1 (555) 567-8901',
      avatar: 'LW',
      status: 'online',
      team: 'Product Team',
      manager: 'James Wilson',
      joinDate: '2021-05-18'
    },
    {
      id: 6,
      name: 'Michael Chen',
      position: 'Engineering Manager',
      department: 'Engineering',
      location: 'San Francisco, CA',
      email: 'michael.chen@company.com',
      phone: '+1 (555) 678-9012',
      avatar: 'MC',
      status: 'online',
      team: 'Engineering Leadership',
      manager: 'Sarah Thompson',
      joinDate: '2020-02-14'
    },
    {
      id: 7,
      name: 'Emily Davis',
      position: 'Design Director',
      department: 'Design',
      location: 'Los Angeles, CA',
      email: 'emily.davis@company.com',
      phone: '+1 (555) 789-0123',
      avatar: 'ED',
      status: 'online',
      team: 'Design Leadership',
      manager: 'Sarah Thompson',
      joinDate: '2019-09-30'
    },
    {
      id: 8,
      name: 'James Wilson',
      position: 'VP of Product',
      department: 'Product',
      location: 'Boston, MA',
      email: 'james.wilson@company.com',
      phone: '+1 (555) 890-1234',
      avatar: 'JW',
      status: 'away',
      team: 'Product Leadership',
      manager: 'Sarah Thompson',
      joinDate: '2018-11-12'
    }
  ];

  const departments = [
    { name: 'Engineering', count: 4, color: 'bg-blue-100 text-blue-800' },
    { name: 'Design', count: 2, color: 'bg-purple-100 text-purple-800' },
    { name: 'Product', count: 2, color: 'bg-green-100 text-green-800' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'away': return 'bg-yellow-500';
      case 'offline': return 'bg-gray-400';
      default: return 'bg-gray-400';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'online': return 'Online';
      case 'away': return 'Away';
      case 'offline': return 'Offline';
      default: return 'Unknown';
    }
  };

  const filteredEmployees = employees.filter(employee => {
    const matchesSearch = employee.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         employee.position.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         employee.department.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (activeTab === 'all') return matchesSearch;
    return matchesSearch && employee.department.toLowerCase() === activeTab.toLowerCase();
  });

  return (
    <DashboardLayout userRole="employee">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Employee Directory</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Find and connect with colleagues across the organization
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button className="bg-gradient-to-r from-blue-600 to-teal-600">
              <Bot className="w-4 h-4 mr-2" />
              AI People Search
            </Button>
            <Button variant="outline">
              <BarChart3 className="w-4 h-4 mr-2" />
              Org Chart
            </Button>
          </div>
        </div>

        {/* Directory Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Employees</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{employees.length}</p>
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
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Departments</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{departments.length}</p>
                </div>
                <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full">
                  <Building2 className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Online Now</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">
                    {employees.filter(e => e.status === 'online').length}
                  </p>
                </div>
                <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full">
                  <Clock className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Remote Workers</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">
                    {employees.filter(e => e.location === 'Remote').length}
                  </p>
                </div>
                <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full">
                  <MapPin className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
              <CardTitle className="text-xl">Directory</CardTitle>
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input
                    placeholder="Search employees..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 w-64"
                  />
                </div>
                <Select>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Locations</SelectItem>
                    <SelectItem value="sf">San Francisco</SelectItem>
                    <SelectItem value="seattle">Seattle</SelectItem>
                    <SelectItem value="remote">Remote</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="sm">
                  <Filter className="w-4 h-4 mr-2" />
                  More Filters
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="all">All ({employees.length})</TabsTrigger>
                <TabsTrigger value="engineering">Engineering ({departments.find(d => d.name === 'Engineering')?.count})</TabsTrigger>
                <TabsTrigger value="design">Design ({departments.find(d => d.name === 'Design')?.count})</TabsTrigger>
                <TabsTrigger value="product">Product ({departments.find(d => d.name === 'Product')?.count})</TabsTrigger>
              </TabsList>

              <TabsContent value={activeTab} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredEmployees.map((employee) => (
                    <Card key={employee.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-start space-x-4">
                          <div className="relative">
                            <Avatar className="w-12 h-12">
                              <AvatarImage src="" alt={employee.name} />
                              <AvatarFallback className="bg-gradient-to-r from-blue-600 to-teal-600 text-white">
                                {employee.avatar}
                              </AvatarFallback>
                            </Avatar>
                            <div className={`absolute -bottom-1 -right-1 w-4 h-4 ${getStatusColor(employee.status)} border-2 border-white dark:border-slate-800 rounded-full`}></div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-slate-900 dark:text-white truncate">{employee.name}</h3>
                            <p className="text-sm text-slate-600 dark:text-slate-400 truncate">{employee.position}</p>
                            <div className="flex items-center space-x-2 mt-1">
                              <Badge variant="secondary" className="text-xs">{employee.department}</Badge>
                              <span className="text-xs text-slate-500 dark:text-slate-400">{getStatusText(employee.status)}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="mt-4 space-y-2">
                          <div className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                            <MapPin className="w-4 h-4 mr-2" />
                            <span className="truncate">{employee.location}</span>
                          </div>
                          <div className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                            <Briefcase className="w-4 h-4 mr-2" />
                            <span className="truncate">{employee.team}</span>
                          </div>
                        </div>

                        <div className="mt-4 flex items-center space-x-2">
                          <Button variant="outline" size="sm" className="flex-1">
                            <MessageSquare className="w-4 h-4 mr-1" />
                            Message
                          </Button>
                          <Button variant="outline" size="sm">
                            <Phone className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Mail className="w-4 h-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {filteredEmployees.length === 0 && (
                  <div className="text-center py-12">
                    <Users className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">No employees found</h3>
                    <p className="text-slate-600 dark:text-slate-400">
                      Try adjusting your search criteria or filters.
                    </p>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Department Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Department Overview</CardTitle>
            <CardDescription>Employee distribution across departments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {departments.map((dept, index) => (
                <div key={index} className="p-4 border border-slate-200 dark:border-slate-700 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-slate-900 dark:text-white">{dept.name}</h4>
                    <Badge className={dept.color}>{dept.count} employees</Badge>
                  </div>
                  <div className="space-y-2">
                    {employees
                      .filter(emp => emp.department === dept.name)
                      .slice(0, 3)
                      .map((emp, empIndex) => (
                        <div key={empIndex} className="flex items-center space-x-2">
                          <Avatar className="w-6 h-6">
                            <AvatarFallback className="bg-gradient-to-r from-blue-600 to-teal-600 text-white text-xs">
                              {emp.avatar}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-sm text-slate-600 dark:text-slate-400">{emp.name}</span>
                        </div>
                      ))}
                    {employees.filter(emp => emp.department === dept.name).length > 3 && (
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        +{employees.filter(emp => emp.department === dept.name).length - 3} more
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}