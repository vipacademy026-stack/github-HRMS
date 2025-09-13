import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-anon-key';

// Only throw error in production if variables are missing
if (process.env.NODE_ENV === 'production' && (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)) {
  throw new Error('Missing Supabase environment variables in production');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  realtime: {
    params: {
      eventsPerSecond: 10,
    },
  },
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});

// Test database connection
export async function testConnection() {
  try {
    const { data, error } = await supabase.from('employees').select('count').limit(1);
    if (error) {
      console.error('Database connection error:', error);
      return false;
    }
    console.log('Database connection successful');
    return true;
  } catch (error) {
    console.error('Database connection failed:', error);
    return false;
  }
}

export type Database = {
  public: {
    Tables: {
      employees: {
        Row: {
          id: string;
          email: string;
          first_name: string;
          last_name: string;
          position: string;
          department: string;
          manager_id: string | null;
          hire_date: string;
          status: 'active' | 'inactive' | 'on_leave';
          location: string;
          phone: string | null;
          avatar_url: string | null;
          role: 'employee' | 'manager' | 'hr' | 'admin';
          salary: number | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          first_name: string;
          last_name: string;
          position: string;
          department: string;
          manager_id?: string | null;
          hire_date: string;
          status?: 'active' | 'inactive' | 'on_leave';
          location: string;
          phone?: string | null;
          avatar_url?: string | null;
          role?: 'employee' | 'manager' | 'hr' | 'admin';
          salary?: number | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          first_name?: string;
          last_name?: string;
          position?: string;
          department?: string;
          manager_id?: string | null;
          hire_date?: string;
          status?: 'active' | 'inactive' | 'on_leave';
          location?: string;
          phone?: string | null;
          avatar_url?: string | null;
          role?: 'employee' | 'manager' | 'hr' | 'admin';
          salary?: number | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      leave_requests: {
        Row: {
          id: string;
          employee_id: string;
          type: 'annual' | 'sick' | 'personal' | 'maternity' | 'paternity';
          start_date: string;
          end_date: string;
          days: number;
          reason: string | null;
          status: 'pending' | 'approved' | 'rejected';
          approved_by: string | null;
          approved_at: string | null;
          emergency_contact: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          employee_id: string;
          type: 'annual' | 'sick' | 'personal' | 'maternity' | 'paternity';
          start_date: string;
          end_date: string;
          days: number;
          reason?: string | null;
          status?: 'pending' | 'approved' | 'rejected';
          approved_by?: string | null;
          approved_at?: string | null;
          emergency_contact?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          employee_id?: string;
          type?: 'annual' | 'sick' | 'personal' | 'maternity' | 'paternity';
          start_date?: string;
          end_date?: string;
          days?: number;
          reason?: string | null;
          status?: 'pending' | 'approved' | 'rejected';
          approved_by?: string | null;
          approved_at?: string | null;
          emergency_contact?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      goals: {
        Row: {
          id: string;
          employee_id: string;
          title: string;
          description: string;
          category: 'technical' | 'learning' | 'leadership' | 'personal';
          priority: 'high' | 'medium' | 'low';
          progress: number;
          status: 'not_started' | 'in_progress' | 'completed' | 'on_hold';
          start_date: string;
          due_date: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          employee_id: string;
          title: string;
          description: string;
          category: 'technical' | 'learning' | 'leadership' | 'personal';
          priority?: 'high' | 'medium' | 'low';
          progress?: number;
          status?: 'not_started' | 'in_progress' | 'completed' | 'on_hold';
          start_date: string;
          due_date: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          employee_id?: string;
          title?: string;
          description?: string;
          category?: 'technical' | 'learning' | 'leadership' | 'personal';
          priority?: 'high' | 'medium' | 'low';
          progress?: number;
          status?: 'not_started' | 'in_progress' | 'completed' | 'on_hold';
          start_date?: string;
          due_date?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      candidates: {
        Row: {
          id: string;
          name: string;
          email: string;
          phone: string | null;
          position: string;
          location: string;
          experience_years: number;
          skills: string[];
          education: string | null;
          status: 'new' | 'screening' | 'interview' | 'offer' | 'hired' | 'rejected';
          stage: string;
          match_score: number;
          salary_expectation: string | null;
          availability: string | null;
          source: string | null;
          resume_url: string | null;
          applied_date: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          email: string;
          phone?: string | null;
          position: string;
          location: string;
          experience_years?: number;
          skills?: string[];
          education?: string | null;
          status?: 'new' | 'screening' | 'interview' | 'offer' | 'hired' | 'rejected';
          stage: string;
          match_score?: number;
          salary_expectation?: string | null;
          availability?: string | null;
          source?: string | null;
          resume_url?: string | null;
          applied_date?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          email?: string;
          phone?: string | null;
          position?: string;
          location?: string;
          experience_years?: number;
          skills?: string[];
          education?: string | null;
          status?: 'new' | 'screening' | 'interview' | 'offer' | 'hired' | 'rejected';
          stage?: string;
          match_score?: number;
          salary_expectation?: string | null;
          availability?: string | null;
          source?: string | null;
          resume_url?: string | null;
          applied_date?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      job_postings: {
        Row: {
          id: string;
          title: string;
          department: string;
          location: string;
          type: 'full_time' | 'part_time' | 'contract' | 'internship';
          salary_min: number | null;
          salary_max: number | null;
          description: string;
          requirements: string[];
          status: 'active' | 'draft' | 'closed' | 'on_hold';
          posted_date: string;
          deadline: string | null;
          created_by: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          department: string;
          location: string;
          type?: 'full_time' | 'part_time' | 'contract' | 'internship';
          salary_min?: number | null;
          salary_max?: number | null;
          description: string;
          requirements?: string[];
          status?: 'active' | 'draft' | 'closed' | 'on_hold';
          posted_date?: string;
          deadline?: string | null;
          created_by: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          department?: string;
          location?: string;
          type?: 'full_time' | 'part_time' | 'contract' | 'internship';
          salary_min?: number | null;
          salary_max?: number | null;
          description?: string;
          requirements?: string[];
          status?: 'active' | 'draft' | 'closed' | 'on_hold';
          posted_date?: string;
          deadline?: string | null;
          created_by?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      attendance: {
        Row: {
          id: string;
          employee_id: string;
          date: string;
          check_in: string | null;
          check_out: string | null;
          break_start: string | null;
          break_end: string | null;
          total_hours: number | null;
          status: 'present' | 'absent' | 'late' | 'half_day';
          location: 'office' | 'remote' | 'client_site';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          employee_id: string;
          date: string;
          check_in?: string | null;
          check_out?: string | null;
          break_start?: string | null;
          break_end?: string | null;
          total_hours?: number | null;
          status?: 'present' | 'absent' | 'late' | 'half_day';
          location?: 'office' | 'remote' | 'client_site';
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          employee_id?: string;
          date?: string;
          check_in?: string | null;
          check_out?: string | null;
          break_start?: string | null;
          break_end?: string | null;
          total_hours?: number | null;
          status?: 'present' | 'absent' | 'late' | 'half_day';
          location?: 'office' | 'remote' | 'client_site';
          created_at?: string;
          updated_at?: string;
        };
      };
      notifications: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          message: string;
          type: 'info' | 'success' | 'warning' | 'error';
          read: boolean;
          action_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          message: string;
          type?: 'info' | 'success' | 'warning' | 'error';
          read?: boolean;
          action_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          title?: string;
          message?: string;
          type?: 'info' | 'success' | 'warning' | 'error';
          read?: boolean;
          action_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      feedback: {
        Row: {
          id: string;
          from_employee_id: string;
          to_employee_id: string;
          type: 'peer' | 'manager' | 'subordinate' | 'self';
          category: string;
          message: string;
          rating: number | null;
          status: 'draft' | 'submitted' | 'acknowledged';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          from_employee_id: string;
          to_employee_id: string;
          type: 'peer' | 'manager' | 'subordinate' | 'self';
          category: string;
          message: string;
          rating?: number | null;
          status?: 'draft' | 'submitted' | 'acknowledged';
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          from_employee_id?: string;
          to_employee_id?: string;
          type?: 'peer' | 'manager' | 'subordinate' | 'self';
          category?: string;
          message?: string;
          rating?: number | null;
          status?: 'draft' | 'submitted' | 'acknowledged';
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
};