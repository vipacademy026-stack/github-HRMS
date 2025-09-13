'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { RealtimeChannel } from '@supabase/supabase-js';

export function useRealtime<T>(
  table: string,
  filter?: string,
  initialData: T[] = []
) {
  const [data, setData] = useState<T[]>(initialData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let channel: RealtimeChannel;

    const setupRealtime = async () => {
      try {
        // Initial data fetch
        let query = supabase.from(table).select('*');
        
        if (filter) {
          const [column, operator, value] = filter.split(/[=<>]/);
          if (operator === 'eq') {
            query = query.eq(column, value);
          } else if (operator === 'gt') {
            query = query.gt(column, value);
          } else if (operator === 'lt') {
            query = query.lt(column, value);
          }
        }

        const { data: initialData, error: fetchError } = await query.order('created_at', { ascending: false });
        
        if (fetchError) {
          console.error('Fetch error:', fetchError);
          setError(fetchError.message);
          setLoading(false);
          return;
        }

        setData(initialData || []);
        setLoading(false);

        // Setup real-time subscription
        channel = supabase
          .channel(`${table}_changes`)
          .on(
            'postgres_changes',
            {
              event: '*',
              schema: 'public',
              table: table,
              filter: filter,
            },
            (payload) => {
              console.log('Real-time update:', payload);
              
              if (payload.eventType === 'INSERT') {
                setData(current => [payload.new as T, ...current]);
              } else if (payload.eventType === 'UPDATE') {
                setData(current =>
                  current.map(item =>
                    (item as any).id === payload.new.id ? payload.new as T : item
                  )
                );
              } else if (payload.eventType === 'DELETE') {
                setData(current =>
                  current.filter(item => (item as any).id !== payload.old.id)
                );
              }
            }
          )
          .subscribe((status) => {
            console.log('Subscription status:', status);
          });

      } catch (err) {
        console.error('Setup error:', err);
        setError(err instanceof Error ? err.message : 'Unknown error');
        setLoading(false);
      }
    };

    setupRealtime();

    return () => {
      if (channel) {
        supabase.removeChannel(channel);
      }
    };
  }, [table, filter]);

  return { data, loading, error, setData };
}

// Hook for single record real-time updates
export function useRealtimeRecord<T>(
  table: string,
  id: string,
  initialData?: T
) {
  const [data, setData] = useState<T | null>(initialData || null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let channel: RealtimeChannel;

    const setupRealtime = async () => {
      try {
        // Initial data fetch
        const { data: initialData, error: fetchError } = await supabase
          .from(table)
          .select('*')
          .eq('id', id)
          .single();
        
        if (fetchError) {
          setError(fetchError.message);
          setLoading(false);
          return;
        }

        setData(initialData);
        setLoading(false);

        // Setup real-time subscription
        channel = supabase
          .channel(`${table}_${id}_changes`)
          .on(
            'postgres_changes',
            {
              event: '*',
              schema: 'public',
              table: table,
              filter: `id=eq.${id}`,
            },
            (payload) => {
              if (payload.eventType === 'UPDATE') {
                setData(payload.new as T);
              } else if (payload.eventType === 'DELETE') {
                setData(null);
              }
            }
          )
          .subscribe();

      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
        setLoading(false);
      }
    };

    if (id) {
      setupRealtime();
    }

    return () => {
      if (channel) {
        supabase.removeChannel(channel);
      }
    };
  }, [table, id]);

  return { data, loading, error, setData };
}