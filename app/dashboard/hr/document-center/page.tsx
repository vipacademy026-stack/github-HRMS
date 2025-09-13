'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  FileText, Folder, Upload, Download, Search, 
  Filter, Eye, Edit, Share, Lock, Bot,
  Calendar, Users, Star, Archive
} from 'lucide-react';

export default function DocumentCenterPage() {
  const [activeTab, setActiveTab] = useState('all');

  const documents = [
    {
      id: 1,
      name: 'Employee Handbook 2024',
      type: 'Policy Document',
      category: 'HR Policies',
      size: '2.4 MB',
      lastModified: '2024-11-15',
      modifiedBy: 'Emily Rodriguez',
      status: 'published',
      downloads: 1247,
      version: '3.2'
    },
    {
      id: 2,
      name: 'Onboarding Checklist Template',
      type: 'Template',
      category: 'Onboarding',
      size: '156 KB',
      lastModified: '2024-12-01',
      modifiedBy: 'Sarah Thompson',
      status: 'published',
      downloads: 89,
      version: '1.5'
    },
    {
      id: 3,
      name: 'Performance Review Form',
      type: 'Form',
      category: 'Performance',
      size: '89 KB',
      lastModified: '2024-10-20',
      modifiedBy: 'Michael Chen',
      status: 'published',
      downloads: 456,
      version: '2.1'
    },
    {
      id: 4,
      name: 'Remote Work Agreement',
      type: 'Contract Template',
      category: 'Legal',
      size: '234 KB',
      lastModified: '2024-09-15',
      modifiedBy: 'Legal Team',
      status: 'draft',
      downloads: 0,
      version: '1.0'
    }
  ];

  const documentCategories = [
    { name: 'HR Policies', count: 15, icon: FileText },
    { name: 'Onboarding', count: 8, icon: Users },
    { name: 'Performance', count: 12, icon: Star },
    { name: 'Legal', count: 6, icon: Lock },
    { name: 'Training', count: 10, icon: Calendar },
    { name: 'Templates', count: 20, icon: Folder }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'draft': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'archived': return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  return (
    <DashboardLayout userRole="hr">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Document Center</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Centralized repository for HR documents, templates, and resources
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button className="bg-gradient-to-r from-blue-600 to-teal-600">
              <Upload className="w-4 h-4 mr-2" />
              Upload Document
            </Button>
            <Button variant="outline">
              <Bot className="w-4 h-4 mr-2" />
              AI Document Assistant
            </Button>
          </div>
        </div>

        {/* Document Categories */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Document Categories</CardTitle>
            <CardDescription>Browse documents by category</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {documentCategories.map((category, index) => (
                <div key={index} className="p-4 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer">
                  <div className="text-center">
                    <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full w-fit mx-auto mb-2">
                      <category.icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <p className="font-medium text-slate-900 dark:text-white">{category.name}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{category.count} documents</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Documents List */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all">All Documents</TabsTrigger>
            <TabsTrigger value="published">Published</TabsTrigger>
            <TabsTrigger value="draft">Drafts</TabsTrigger>
            <TabsTrigger value="archived">Archived</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                  <CardTitle className="text-xl capitalize">{activeTab} Documents</CardTitle>
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <Input placeholder="Search documents..." className="pl-10 w-64" />
                    </div>
                    <Select>
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="Category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Categories</SelectItem>
                        <SelectItem value="policies">HR Policies</SelectItem>
                        <SelectItem value="templates">Templates</SelectItem>
                        <SelectItem value="forms">Forms</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" />
                      Filter
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {documents
                  .filter(doc => activeTab === 'all' || doc.status === activeTab)
                  .map((document) => (
                    <div key={document.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-start space-x-4">
                          <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                            <FileText className="w-6 h-6 text-blue-600" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{document.name}</h3>
                              <Badge className={getStatusColor(document.status)}>
                                {document.status.charAt(0).toUpperCase() + document.status.slice(1)}
                              </Badge>
                            </div>
                            <div className="flex items-center space-x-4 text-sm text-slate-600 dark:text-slate-400">
                              <span>{document.type}</span>
                              <span>{document.category}</span>
                              <span>{document.size}</span>
                              <span>v{document.version}</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-slate-600 dark:text-slate-400">
                            {document.downloads} downloads
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-700">
                        <div className="text-sm text-slate-500 dark:text-slate-400">
                          <span>Modified by {document.modifiedBy} on {new Date(document.lastModified).toLocaleDateString()}</span>
                        </div>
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
                            <Download className="w-4 h-4 mr-1" />
                            Download
                          </Button>
                          <Button variant="outline" size="sm">
                            <Share className="w-4 h-4 mr-1" />
                            Share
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