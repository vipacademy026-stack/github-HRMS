'use client';

import { DatabaseStatus } from '@/components/database-status';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Database, ArrowLeft, CheckCircle, Users, 
  Calendar, Target, Briefcase, Clock
} from 'lucide-react';
import Link from 'next/link';

export default function DatabaseTestPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center">
              <Database className="w-8 h-8 mr-3 text-blue-600" />
              Database Connection Test
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Verify your Supabase database connection and setup
            </p>
          </div>
          <Link href="/">
            <Button variant="outline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to App
            </Button>
          </Link>
        </div>

        {/* Database Status Component */}
        <DatabaseStatus />

        {/* Expected Tables Info */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <CheckCircle className="w-5 h-5 mr-2" />
              Expected Database Schema
            </CardTitle>
            <CardDescription>
              The following tables should be created in your Supabase database
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { name: 'employees', icon: Users, description: 'Employee master data with roles and hierarchy' },
                { name: 'leave_requests', icon: Calendar, description: 'Leave applications and approvals' },
                { name: 'goals', icon: Target, description: 'Employee goals and objectives tracking' },
                { name: 'candidates', icon: Briefcase, description: 'Job applicants and recruitment pipeline' },
                { name: 'job_postings', icon: Briefcase, description: 'Open positions and job descriptions' },
                { name: 'attendance', icon: Clock, description: 'Daily attendance and time tracking' },
                { name: 'notifications', icon: CheckCircle, description: 'System notifications and alerts' },
                { name: 'feedback', icon: Users, description: 'Peer feedback and performance reviews' }
              ].map((table) => (
                <div key={table.name} className="flex items-center space-x-3 p-3 border border-slate-200 dark:border-slate-700 rounded-lg">
                  <table.icon className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">{table.name}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{table.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Setup Instructions */}
        <Card>
          <CardHeader>
            <CardTitle>Setup Instructions</CardTitle>
            <CardDescription>
              Follow these steps if you encounter any database issues
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <Badge variant="outline" className="mt-0.5">1</Badge>
                <div>
                  <p className="font-medium text-slate-900 dark:text-white">Verify Supabase Project</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Ensure your Supabase project is active and accessible
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Badge variant="outline" className="mt-0.5">2</Badge>
                <div>
                  <p className="font-medium text-slate-900 dark:text-white">Run Database Migration</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Execute the SQL migration files in your Supabase SQL editor
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Badge variant="outline" className="mt-0.5">3</Badge>
                <div>
                  <p className="font-medium text-slate-900 dark:text-white">Setup Sample Data</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Use the "Setup Sample Data" button to populate test records
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}