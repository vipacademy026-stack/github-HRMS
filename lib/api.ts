'use client';

import { supabase } from './supabase';
import { toast } from 'sonner';

// Employee API
export const employeeApi = {
  async getAll() {
    const { data, error } = await supabase
      .from('employees')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  async getById(id: string) {
    const { data, error } = await supabase
      .from('employees')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  },

  async getByManager(managerId: string) {
    const { data, error } = await supabase
      .from('employees')
      .select('*')
      .eq('manager_id', managerId);
    
    if (error) throw error;
    return data;
  },

  async update(id: string, updates: any) {
    const { data, error } = await supabase
      .from('employees')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }
};

// Leave Requests API
export const leaveApi = {
  async getByEmployee(employeeId: string) {
    const { data, error } = await supabase
      .from('leave_requests')
      .select(`
        *,
        employee:employees(first_name, last_name, position)
      `)
      .eq('employee_id', employeeId)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  async getPendingForManager(managerId: string) {
    const { data, error } = await supabase
      .from('leave_requests')
      .select(`
        *,
        employee:employees!inner(first_name, last_name, position, manager_id)
      `)
      .eq('employee.manager_id', managerId)
      .eq('status', 'pending')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  async create(leaveRequest: any) {
    const { data, error } = await supabase
      .from('leave_requests')
      .insert(leaveRequest)
      .select()
      .single();
    
    if (error) throw error;
    toast.success('Leave request submitted successfully');
    return data;
  },

  async approve(id: string, approverId: string) {
    const { data, error } = await supabase
      .from('leave_requests')
      .update({
        status: 'approved',
        approved_by: approverId,
        approved_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    toast.success('Leave request approved');
    return data;
  },

  async reject(id: string, approverId: string) {
    const { data, error } = await supabase
      .from('leave_requests')
      .update({
        status: 'rejected',
        approved_by: approverId,
        approved_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    toast.success('Leave request rejected');
    return data;
  }
};

// Goals API
export const goalsApi = {
  async getByEmployee(employeeId: string) {
    const { data, error } = await supabase
      .from('goals')
      .select('*')
      .eq('employee_id', employeeId)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  async create(goal: any) {
    const { data, error } = await supabase
      .from('goals')
      .insert(goal)
      .select()
      .single();
    
    if (error) throw error;
    toast.success('Goal created successfully');
    return data;
  },

  async updateProgress(id: string, progress: number) {
    const status = progress === 100 ? 'completed' : progress > 0 ? 'in_progress' : 'not_started';
    
    const { data, error } = await supabase
      .from('goals')
      .update({
        progress,
        status,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    toast.success('Goal progress updated');
    return data;
  },

  async delete(id: string) {
    const { error } = await supabase
      .from('goals')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    toast.success('Goal deleted successfully');
  }
};

// Candidates API
export const candidatesApi = {
  async getAll() {
    const { data, error } = await supabase
      .from('candidates')
      .select('*')
      .order('applied_date', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  async updateStatus(id: string, status: string, stage: string) {
    const { data, error } = await supabase
      .from('candidates')
      .update({
        status,
        stage,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    toast.success(`Candidate status updated to ${status}`);
    return data;
  },

  async create(candidate: any) {
    const { data, error } = await supabase
      .from('candidates')
      .insert(candidate)
      .select()
      .single();
    
    if (error) throw error;
    toast.success('Candidate added successfully');
    return data;
  }
};

// Job Postings API
export const jobPostingsApi = {
  async getAll() {
    const { data, error } = await supabase
      .from('job_postings')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  async create(jobPosting: any) {
    const { data, error } = await supabase
      .from('job_postings')
      .insert(jobPosting)
      .select()
      .single();
    
    if (error) throw error;
    toast.success('Job posting created successfully');
    return data;
  },

  async updateStatus(id: string, status: string) {
    const { data, error } = await supabase
      .from('job_postings')
      .update({
        status,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    toast.success(`Job posting ${status}`);
    return data;
  }
};

// Attendance API
export const attendanceApi = {
  async checkIn(employeeId: string, location: 'office' | 'remote' | 'client_site') {
    const today = new Date().toISOString().split('T')[0];
    const now = new Date().toISOString();

    const { data, error } = await supabase
      .from('attendance')
      .upsert({
        employee_id: employeeId,
        date: today,
        check_in: now,
        status: 'present',
        location,
        updated_at: now
      })
      .select()
      .single();
    
    if (error) throw error;
    toast.success('Checked in successfully');
    return data;
  },

  async checkOut(employeeId: string) {
    const today = new Date().toISOString().split('T')[0];
    const now = new Date().toISOString();

    // Get today's attendance record
    const { data: attendance } = await supabase
      .from('attendance')
      .select('*')
      .eq('employee_id', employeeId)
      .eq('date', today)
      .single();

    if (!attendance) {
      throw new Error('No check-in record found for today');
    }

    // Calculate total hours
    const checkInTime = new Date(attendance.check_in);
    const checkOutTime = new Date(now);
    const totalHours = (checkOutTime.getTime() - checkInTime.getTime()) / (1000 * 60 * 60);

    const { data, error } = await supabase
      .from('attendance')
      .update({
        check_out: now,
        total_hours: Math.round(totalHours * 100) / 100,
        updated_at: now
      })
      .eq('id', attendance.id)
      .select()
      .single();
    
    if (error) throw error;
    toast.success('Checked out successfully');
    return data;
  },

  async getByEmployee(employeeId: string, startDate?: string, endDate?: string) {
    let query = supabase
      .from('attendance')
      .select('*')
      .eq('employee_id', employeeId);

    if (startDate) query = query.gte('date', startDate);
    if (endDate) query = query.lte('date', endDate);

    const { data, error } = await query.order('date', { ascending: false });
    
    if (error) throw error;
    return data;
  }
};

// Notifications API
export const notificationsApi = {
  async create(notification: {
    user_id: string;
    title: string;
    message: string;
    type: 'info' | 'success' | 'warning' | 'error';
    action_url?: string;
  }) {
    const { data, error } = await supabase
      .from('notifications')
      .insert(notification)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async markAsRead(id: string) {
    const { data, error } = await supabase
      .from('notifications')
      .update({ read: true, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }
};