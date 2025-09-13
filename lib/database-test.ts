'use client';

import { supabase } from './supabase';
import { toast } from 'sonner';

export async function testDatabaseConnection() {
  try {
    console.log('Testing database connection...');
    console.log('Supabase URL:', process.env.NEXT_PUBLIC_SUPABASE_URL);
    
    // Test basic connection
    const { data: connectionTest, error: connectionError } = await supabase
      .from('employees')
      .select('count')
      .limit(1);
    
    if (connectionError) {
      console.error('Connection test failed:', connectionError);
      toast.error(`Database connection failed: ${connectionError.message}`);
      return false;
    }

    console.log('✅ Database connection successful');
    toast.success('Database connection successful');

    // Test table existence
    const tables = ['employees', 'leave_requests', 'goals', 'candidates', 'job_postings', 'attendance', 'notifications', 'feedback'];
    const tableResults = [];

    for (const table of tables) {
      try {
        const { data, error } = await supabase
          .from(table)
          .select('count')
          .limit(1);
        
        if (error) {
          console.error(`❌ Table ${table} error:`, error.message);
          tableResults.push({ table, status: 'error', message: error.message });
        } else {
          console.log(`✅ Table ${table} accessible`);
          tableResults.push({ table, status: 'success' });
        }
      } catch (err) {
        console.error(`❌ Table ${table} exception:`, err);
        tableResults.push({ table, status: 'error', message: 'Exception occurred' });
      }
    }

    // Test sample data
    try {
      const { data: employees, error: empError } = await supabase
        .from('employees')
        .select('*')
        .limit(5);
      
      if (empError) {
        console.error('❌ Sample data test failed:', empError);
        toast.warning('Database connected but sample data may be missing');
      } else {
        console.log(`✅ Found ${employees?.length || 0} sample employees`);
        if (employees && employees.length > 0) {
          toast.success(`Database ready with ${employees.length} sample employees`);
        } else {
          toast.info('Database connected but no sample data found');
        }
      }
    } catch (err) {
      console.error('❌ Sample data exception:', err);
    }

    // Test real-time functionality
    try {
      const channel = supabase
        .channel('test_realtime')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'employees' }, (payload) => {
          console.log('✅ Real-time test successful:', payload);
        })
        .subscribe((status) => {
          console.log('Real-time subscription status:', status);
          if (status === 'SUBSCRIBED') {
            toast.success('Real-time functionality active');
          }
        });

      // Clean up test channel after 5 seconds
      setTimeout(() => {
        supabase.removeChannel(channel);
      }, 5000);

    } catch (err) {
      console.error('❌ Real-time test failed:', err);
      toast.warning('Real-time functionality may not be working');
    }

    return true;

  } catch (error) {
    console.error('❌ Database test failed:', error);
    toast.error('Database connection test failed');
    return false;
  }
}

export async function checkTableStructure() {
  try {
    const { data, error } = await supabase.rpc('get_table_info');
    
    if (error) {
      console.log('Table structure check not available (expected in development)');
      return null;
    }
    
    return data;
  } catch (err) {
    console.log('Table structure check not available');
    return null;
  }
}

export async function seedSampleData() {
  try {
    console.log('Checking for existing sample data...');
    
    const { data: existingEmployees } = await supabase
      .from('employees')
      .select('id')
      .limit(1);
    
    if (existingEmployees && existingEmployees.length > 0) {
      console.log('Sample data already exists');
      toast.info('Sample data already exists in database');
      return true;
    }

    console.log('Seeding sample data...');
    toast.info('Setting up sample data...');

    // Insert sample employees
    const { error: empError } = await supabase
      .from('employees')
      .insert([
        {
          id: 'emp-001',
          email: 'sarah.johnson@company.com',
          first_name: 'Sarah',
          last_name: 'Johnson',
          position: 'Senior Software Engineer',
          department: 'Engineering',
          role: 'employee',
          location: 'San Francisco, CA',
          hire_date: '2022-03-15',
          phone: '+1 (555) 123-4567'
        },
        {
          id: 'mgr-001',
          email: 'michael.chen@company.com',
          first_name: 'Michael',
          last_name: 'Chen',
          position: 'Engineering Manager',
          department: 'Engineering',
          role: 'manager',
          location: 'San Francisco, CA',
          hire_date: '2020-02-14',
          phone: '+1 (555) 678-9012'
        },
        {
          id: 'hr-001',
          email: 'emily.rodriguez@company.com',
          first_name: 'Emily',
          last_name: 'Rodriguez',
          position: 'HR Director',
          department: 'Human Resources',
          role: 'hr',
          location: 'San Francisco, CA',
          hire_date: '2019-03-20',
          phone: '+1 (555) 789-0123'
        }
      ]);

    if (empError) {
      console.error('Error seeding employees:', empError);
      toast.error('Failed to seed employee data');
      return false;
    }

    // Update manager relationships
    await supabase
      .from('employees')
      .update({ manager_id: 'mgr-001' })
      .eq('id', 'emp-001');

    // Insert sample candidates
    await supabase
      .from('candidates')
      .insert([
        {
          name: 'Alex Johnson',
          email: 'alex.johnson@email.com',
          phone: '+1 (555) 123-4567',
          position: 'Senior Full Stack Developer',
          location: 'San Francisco, CA',
          experience_years: 6,
          skills: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
          status: 'interview',
          stage: 'Technical Interview',
          match_score: 92,
          applied_date: '2024-12-10'
        },
        {
          name: 'Sarah Chen',
          email: 'sarah.chen@email.com',
          phone: '+1 (555) 234-5678',
          position: 'Product Manager',
          location: 'Seattle, WA',
          experience_years: 8,
          skills: ['Product Strategy', 'Agile', 'Analytics'],
          status: 'screening',
          stage: 'Resume Review',
          match_score: 88,
          applied_date: '2024-12-08'
        }
      ]);

    console.log('✅ Sample data seeded successfully');
    toast.success('Sample data setup complete');
    return true;

  } catch (error) {
    console.error('❌ Failed to seed sample data:', error);
    toast.error('Failed to setup sample data');
    return false;
  }
}