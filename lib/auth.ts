'use client';

import { supabase } from './supabase';
import { toast } from 'sonner';

export interface User {
  id: string;
  email: string;
  role: 'employee' | 'manager' | 'hr' | 'admin';
  employee_id?: string;
  first_name?: string;
  last_name?: string;
  position?: string;
  department?: string;
}

export interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
}

class AuthService {
  private static instance: AuthService;
  private authState: AuthState = {
    user: null,
    loading: true,
    error: null
  };
  private listeners: ((state: AuthState) => void)[] = [];

  static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService();
    }
    return AuthService.instance;
  }

  constructor() {
    this.initializeAuth();
  }

  private async initializeAuth() {
    try {
      // Get initial session
      const { data: { session }, error } = await supabase.auth.getSession();
      
      if (error) {
        this.updateState({ user: null, loading: false, error: error.message });
        return;
      }

      if (session?.user) {
        const user = await this.getUserProfile(session.user.id);
        this.updateState({ user, loading: false, error: null });
      } else {
        this.updateState({ user: null, loading: false, error: null });
      }

      // Listen for auth changes
      supabase.auth.onAuthStateChange(async (event, session) => {
        console.log('Auth state changed:', event, session?.user?.email);
        
        if (session?.user) {
          const user = await this.getUserProfile(session.user.id);
          this.updateState({ user, loading: false, error: null });
        } else {
          this.updateState({ user: null, loading: false, error: null });
        }
      });

    } catch (error) {
      console.error('Auth initialization error:', error);
      this.updateState({ 
        user: null, 
        loading: false, 
        error: error instanceof Error ? error.message : 'Authentication error' 
      });
    }
  }

  private async getUserProfile(userId: string): Promise<User | null> {
    try {
      const { data: employee, error } = await supabase
        .from('employees')
        .select('*')
        .eq('id', userId)
        .single();

      if (error || !employee) {
        console.log('No employee profile found, using default user data');
        return {
          id: userId,
          email: 'user@company.com',
          role: 'employee'
        };
      }

      return {
        id: employee.id,
        email: employee.email,
        role: employee.role,
        employee_id: employee.id,
        first_name: employee.first_name,
        last_name: employee.last_name,
        position: employee.position,
        department: employee.department
      };
    } catch (error) {
      console.error('Error fetching user profile:', error);
      return {
        id: userId,
        email: 'user@company.com',
        role: 'employee'
      };
    }
  }

  private updateState(newState: Partial<AuthState>) {
    this.authState = { ...this.authState, ...newState };
    this.listeners.forEach(listener => listener(this.authState));
  }

  subscribe(listener: (state: AuthState) => void) {
    this.listeners.push(listener);
    // Immediately call with current state
    listener(this.authState);
    
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  getState(): AuthState {
    return this.authState;
  }

  async signIn(email: string, password: string): Promise<{ success: boolean; error?: string }> {
    try {
      this.updateState({ loading: true, error: null });

      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (error) {
        this.updateState({ loading: false, error: error.message });
        toast.error(error.message);
        return { success: false, error: error.message };
      }

      if (data.user) {
        const user = await this.getUserProfile(data.user.id);
        this.updateState({ user, loading: false, error: null });
        toast.success('Signed in successfully');
        return { success: true };
      }

      return { success: false, error: 'No user data received' };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Sign in failed';
      this.updateState({ loading: false, error: errorMessage });
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    }
  }

  async signUp(email: string, password: string, userData: {
    firstName: string;
    lastName: string;
    position: string;
    department: string;
    role?: 'employee' | 'manager' | 'hr';
  }): Promise<{ success: boolean; error?: string }> {
    try {
      this.updateState({ loading: true, error: null });

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            first_name: userData.firstName,
            last_name: userData.lastName,
            position: userData.position,
            department: userData.department,
            role: userData.role || 'employee'
          }
        }
      });

      if (error) {
        this.updateState({ loading: false, error: error.message });
        toast.error(error.message);
        return { success: false, error: error.message };
      }

      if (data.user) {
        // Create employee record
        const { error: profileError } = await supabase
          .from('employees')
          .insert({
            id: data.user.id,
            email: email,
            first_name: userData.firstName,
            last_name: userData.lastName,
            position: userData.position,
            department: userData.department,
            role: userData.role || 'employee',
            location: 'Remote',
            hire_date: new Date().toISOString().split('T')[0],
            status: 'active'
          });

        if (profileError) {
          console.error('Profile creation error:', profileError);
        }

        toast.success('Account created successfully');
        return { success: true };
      }

      return { success: false, error: 'No user data received' };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Sign up failed';
      this.updateState({ loading: false, error: errorMessage });
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    }
  }

  async signOut(): Promise<void> {
    try {
      const { error } = await supabase.auth.signOut();
      
      if (error) {
        toast.error(error.message);
        return;
      }

      this.updateState({ user: null, loading: false, error: null });
      toast.success('Signed out successfully');
    } catch (error) {
      console.error('Sign out error:', error);
      toast.error('Sign out failed');
    }
  }

  async resetPassword(email: string): Promise<{ success: boolean; error?: string }> {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`
      });

      if (error) {
        toast.error(error.message);
        return { success: false, error: error.message };
      }

      toast.success('Password reset email sent');
      return { success: true };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Password reset failed';
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    }
  }

  // Demo login methods for testing
  async demoLogin(role: 'employee' | 'manager' | 'hr'): Promise<{ success: boolean; error?: string }> {
    const demoUsers = {
      employee: { email: 'sarah.johnson@company.com', id: 'emp-001' },
      manager: { email: 'michael.chen@company.com', id: 'mgr-001' },
      hr: { email: 'emily.rodriguez@company.com', id: 'hr-001' }
    };

    const demoUser = demoUsers[role];
    
    // Simulate authentication for demo
    const user: User = {
      id: demoUser.id,
      email: demoUser.email,
      role: role,
      employee_id: demoUser.id,
      first_name: role === 'employee' ? 'Sarah' : role === 'manager' ? 'Michael' : 'Emily',
      last_name: role === 'employee' ? 'Johnson' : role === 'manager' ? 'Chen' : 'Rodriguez',
      position: role === 'employee' ? 'Senior Software Engineer' : role === 'manager' ? 'Engineering Manager' : 'HR Director',
      department: role === 'hr' ? 'Human Resources' : 'Engineering'
    };

    this.updateState({ user, loading: false, error: null });
    toast.success(`Demo login as ${role}`);
    return { success: true };
  }
}

export const authService = AuthService.getInstance();