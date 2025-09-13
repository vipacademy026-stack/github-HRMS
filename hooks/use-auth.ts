'use client';

import { useEffect, useState } from 'react';
import { authService, AuthState, User } from '@/lib/auth';

export function useAuth() {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    loading: true,
    error: null
  });

  useEffect(() => {
    const unsubscribe = authService.subscribe(setAuthState);
    return unsubscribe;
  }, []);

  return {
    user: authState.user,
    loading: authState.loading,
    error: authState.error,
    signIn: authService.signIn.bind(authService),
    signUp: authService.signUp.bind(authService),
    signOut: authService.signOut.bind(authService),
    resetPassword: authService.resetPassword.bind(authService),
    demoLogin: authService.demoLogin.bind(authService),
    isAuthenticated: !!authState.user,
    isEmployee: authState.user?.role === 'employee',
    isManager: authState.user?.role === 'manager',
    isHR: authState.user?.role === 'hr',
    isAdmin: authState.user?.role === 'admin'
  };
}