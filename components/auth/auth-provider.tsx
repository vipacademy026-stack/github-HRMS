'use client';

import { useAuth } from '@/hooks/use-auth';
import { Toaster } from '@/components/ui/sonner';

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  return (
    <>
      {children}
      <Toaster />
    </>
  );
}