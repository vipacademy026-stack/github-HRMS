'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  UserCheck, Shield, Users, Settings, Plus,
  Search, Filter, Eye, Edit, Lock, Unlock,
  Crown, Key, Bot, BarChart3
} from 'lucide-react';

export default function RoleManagementPage() {
  const [activeTab, setActiveTab] = useState('roles');

  const roles = [
    {
      id: 1,
      name: 'HR Administrator',
      description: 'Full access to HR systems and employee data',
      permissions: ['read_all', 'write_all', 'delete_records', 'manage_users'],
      users: 3,
      level: 'admin',
      lastModified: '2024-11-15'
    },
    {
      id: 2,
      name: 'Manager',
      description: 'Access to team data and approval workflows',
      permissions: ['read_team', 'approve_requests', 'view_reports'],
      users: 45,
      level: 'manager',
      lastModified: '2024-10-20'
    },
    {
      id: 3,
      name: 'Employee',
      description: 'Standard employee access to personal data',
      permissions: ['read_own', 'update_profile', 'submit_requests'],
      users: 1199,
      level: 'user',
      lastModified: '2024-09-10'
    },
    {
      id: 4,
      name: 'Recruiter',
      description: 'Access to recruitment and candidate management',
      permissions: ['read_candidates', 'manage_jobs', 'schedule_interviews'],
      users: 12,
      level: 'specialist',
      lastModified: '2024-11-01'
    }
  ];

  const permissions = [
    { id: 'read_all', name: 'Read All Data', category: 'Data Access', critical: true },
    { id: 'write_all', name: 'Write All Data', category: 'Data Access', critical: true },
    { id: 'delete_records', name: 'Delete Records', category: 'Data Management', critical: true },
    { id: 'manage_users', name: 'Manage Users', category: 'User Management', critical: true },
    { id: 'approve_requests', name: 'Approve Requests', category: 'Workflow', critical: false },
    { id: 'view_reports', name: 'View Reports', category: 'Analytics', critical: false },
    { id: 'manage_jobs', name: 'Manage Job Postings', category: 'Recruitment', critical: false },
    { id: 'schedule_interviews', name: 'Schedule Interviews', category: 'Recruitment', critical: false }
  ];

  const roleUsers = [
    {
      id: 1,
      name: 'Emily Rodriguez',
      email: 'emily.rodriguez@company.com',
      role: 'HR Administrator',
      avatar: 'ER',
      lastLogin: '2024-12-20T09:30:00Z',
      status: 'active'
    },
    {
      id: 2,
      name: 'Michael Chen',
      email: 'michael.chen@company.com',
      role: 'Manager',
      avatar: 'MC',
      lastLogin: '2024-12-20T08:15:00Z',
      status: 'active'
    },
    {
      id: 3,
      name: 'Sarah Johnson',
      email: 'sarah.johnson@company.com',
      role: 'Employee',
      avatar: 'SJ',
      lastLogin: '2024-12-19T16:45:00Z',
      status: 'active'
    }
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'admin': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'manager': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'specialist': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400';
      case 'user': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getLevelIcon = (level: string) => {
    switch (level) {
      case 'admin': return <Crown className="w-4 h-4" />;
      case 'manager': return <Shield className="w-4 h-4" />;
      case 'specialist': return <Key className="w-4 h-4" />;
      default: return <UserCheck className="w-4 h-4" />;
    }
  };

  return (
    <DashboardLayout userRole="hr">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Role Management</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Manage user roles, permissions, and access controls
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button className="bg-gradient-to-r from-blue-600 to-teal-600">
              <Plus className="w-4 h-4 mr-2" />
              Create Role
            </Button>
            <Button variant="outline">
              <Bot className="w-4 h-4 mr-2" />
              AI Security Assistant
            </Button>
          </div>
        </div>

        {/* Role Overview Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Roles</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{roles.length}</p>
                </div>
                <UserCheck className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Active Users</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">
                    {roles.reduce((acc, role) => acc + role.users, 0)}
                  </p>
                </div>
                <Users className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Permissions</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{permissions.length}</p>
                </div>
                <Shield className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Admin Roles</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">
                    {roles.filter(r => r.level === 'admin').length}
                  </p>
                </div>
                <Crown className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="roles">Roles</TabsTrigger>
            <TabsTrigger value="permissions">Permissions</TabsTrigger>
            <TabsTrigger value="users">User Assignment</TabsTrigger>
          </TabsList>

          <TabsContent value="roles" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">System Roles</CardTitle>
                <CardDescription>Manage role definitions and access levels</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {roles.map((role) => (
                  <div key={role.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          {getLevelIcon(role.level)}
                          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{role.name}</h3>
                          <Badge className={getLevelColor(role.level)}>{role.level}</Badge>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">{role.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {role.permissions.map((permission, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {permission.replace('_', ' ')}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-slate-900 dark:text-white">{role.users}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">users</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-700">
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        Last modified: {new Date(role.lastModified).toLocaleDateString()}
                      </p>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-1" />
                          View
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="w-4 h-4 mr-1" />
                          Edit
                        </Button>
                        <Button variant="outline" size="sm">
                          <Users className="w-4 h-4 mr-1" />
                          Assign Users
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="permissions" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Permission Management</CardTitle>
                <CardDescription>Configure system permissions and access controls</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {permissions.map((permission) => (
                  <div key={permission.id} className="flex items-center justify-between p-4 border border-slate-200 dark:border-slate-700 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                        {permission.critical ? (
                          <Lock className="w-5 h-5 text-red-600" />
                        ) : (
                          <Unlock className="w-5 h-5 text-blue-600" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white">{permission.name}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{permission.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      {permission.critical && (
                        <Badge variant="destructive" className="text-xs">Critical</Badge>
                      )}
                      <div className="flex items-center space-x-2">
                        <Label htmlFor={`perm-${permission.id}`} className="text-sm">Active</Label>
                        <Switch id={`perm-${permission.id}`} defaultChecked />
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                  <CardTitle className="text-xl">User Role Assignment</CardTitle>
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <Input placeholder="Search users..." className="pl-10 w-64" />
                    </div>
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" />
                      Filter
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {roleUsers.map((user) => (
                  <div key={user.id} className="flex items-center justify-between p-4 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src="" alt={user.name} />
                        <AvatarFallback className="bg-gradient-to-r from-blue-600 to-teal-600 text-white">
                          {user.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white">{user.name}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{user.email}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-500">
                          Last login: {new Date(user.lastLogin).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <Badge className={getLevelColor(roles.find(r => r.name === user.role)?.level || 'user')}>
                        {user.role}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Edit className="w-4 h-4 mr-1" />
                          Change Role
                        </Button>
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-1" />
                          View Access
                        </Button>
                      </div>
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