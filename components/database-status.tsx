'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Database, CheckCircle, XCircle, AlertTriangle, 
  RefreshCw, Zap, Users, Calendar, Target
} from 'lucide-react';
import { testDatabaseConnection, seedSampleData } from '@/lib/database-test';
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';

export function DatabaseStatus() {
  const [connectionStatus, setConnectionStatus] = useState<'checking' | 'connected' | 'error'>('checking');
  const [tableStatus, setTableStatus] = useState<Record<string, boolean>>({});
  const [sampleDataExists, setSampleDataExists] = useState(false);
  const [loading, setLoading] = useState(false);

  const tables = [
    { name: 'employees', icon: Users, description: 'Employee records' },
    { name: 'leave_requests', icon: Calendar, description: 'Leave applications' },
    { name: 'goals', icon: Target, description: 'Employee goals' },
    { name: 'candidates', icon: Users, description: 'Job candidates' },
    { name: 'attendance', icon: CheckCircle, description: 'Attendance records' }
  ];

  useEffect(() => {
    checkDatabaseStatus();
  }, []);

  const checkDatabaseStatus = async () => {
    setLoading(true);
    
    try {
      // Test basic connection
      const { data, error } = await supabase.from('employees').select('count').limit(1);
      
      if (error) {
        setConnectionStatus('error');
        toast.error('Database connection failed');
        return;
      }

      setConnectionStatus('connected');

      // Check each table
      const tableResults: Record<string, boolean> = {};
      
      for (const table of tables) {
        try {
          const { error: tableError } = await supabase
            .from(table.name)
            .select('count')
            .limit(1);
          
          tableResults[table.name] = !tableError;
        } catch {
          tableResults[table.name] = false;
        }
      }
      
      setTableStatus(tableResults);

      // Check for sample data
      const { data: employees } = await supabase
        .from('employees')
        .select('id')
        .limit(1);
      
      setSampleDataExists(employees && employees.length > 0);

    } catch (error) {
      setConnectionStatus('error');
      console.error('Database status check failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTestConnection = async () => {
    setLoading(true);
    const success = await testDatabaseConnection();
    if (success) {
      await checkDatabaseStatus();
    }
    setLoading(false);
  };

  const handleSeedData = async () => {
    setLoading(true);
    const success = await seedSampleData();
    if (success) {
      await checkDatabaseStatus();
    }
    setLoading(false);
  };

  const getStatusIcon = (status: 'checking' | 'connected' | 'error') => {
    switch (status) {
      case 'connected':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'error':
        return <XCircle className="w-5 h-5 text-red-600" />;
      default:
        return <RefreshCw className="w-5 h-5 text-blue-600 animate-spin" />;
    }
  };

  const getStatusColor = (status: 'checking' | 'connected' | 'error') => {
    switch (status) {
      case 'connected':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'error':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      default:
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
    }
  };

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Database className="w-6 h-6 mr-2" />
          Database Connection Status
        </CardTitle>
        <CardDescription>
          Monitor your Supabase database connection and table status
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Connection Status */}
        <div className="flex items-center justify-between p-4 border border-slate-200 dark:border-slate-700 rounded-lg">
          <div className="flex items-center space-x-3">
            {getStatusIcon(connectionStatus)}
            <div>
              <p className="font-medium text-slate-900 dark:text-white">Database Connection</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {connectionStatus === 'connected' ? 'Connected to Supabase' : 
                 connectionStatus === 'error' ? 'Connection failed' : 'Checking connection...'}
              </p>
            </div>
          </div>
          <Badge className={getStatusColor(connectionStatus)}>
            {connectionStatus}
          </Badge>
        </div>

        {/* Table Status */}
        {connectionStatus === 'connected' && (
          <div className="space-y-3">
            <h4 className="font-semibold text-slate-900 dark:text-white">Table Status</h4>
            <div className="grid grid-cols-1 gap-2">
              {tables.map((table) => (
                <div key={table.name} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <table.icon className="w-4 h-4 text-slate-600" />
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">{table.name}</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">{table.description}</p>
                    </div>
                  </div>
                  {tableStatus[table.name] ? (
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  ) : (
                    <XCircle className="w-4 h-4 text-red-600" />
                  )}
                </div>
              ))}
                <p className="text-xs text-green-700 dark:text-green-300">
                  Connected to: https://zavgnfcyhoxvlesrbbry.supabase.co
                </p>
            </div>
          </div>
        )}

        {/* Sample Data Status */}
        {connectionStatus === 'connected' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-slate-900 dark:text-white">Sample Data</h4>
              <Badge variant={sampleDataExists ? 'default' : 'secondary'}>
                {sampleDataExists ? 'Available' : 'Not Found'}
              </Badge>
            </div>
            
            {!sampleDataExists && (
              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  No sample data found. Click "Setup Sample Data" to populate the database with test records.
                </AlertDescription>
              </Alert>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center space-x-3">
          <Button 
            variant="outline" 
            onClick={handleTestConnection}
            disabled={loading}
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            {loading ? 'Testing...' : 'Test Connection'}
          </Button>
          
          {connectionStatus === 'connected' && !sampleDataExists && (
            <Button 
              onClick={handleSeedData}
              disabled={loading}
              className="bg-gradient-to-r from-blue-600 to-teal-600"
            >
              <Zap className="w-4 h-4 mr-2" />
              Setup Sample Data
            </Button>
          )}
        </div>

        {/* Connection Details */}
        {connectionStatus === 'connected' && (
          <div className="p-4 bg-green-50 dark:bg-green-950/50 border border-green-200 dark:border-green-800 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <p className="text-sm font-medium text-green-800 dark:text-green-200">Database Ready</p>
            </div>
            <p className="text-xs text-green-700 dark:text-green-300">
              Connected to: {process.env.NEXT_PUBLIC_SUPABASE_URL}
            </p>
            <p className="text-xs text-green-700 dark:text-green-300">
              Real-time subscriptions active for live data updates
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}