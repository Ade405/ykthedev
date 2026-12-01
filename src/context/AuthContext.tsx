import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { AUTHORIZED_ADMIN_EMAIL, supabase } from '../lib/supabase';

interface AuthContextValue {
  user: User | null;
  session: Session | null;
  isAuthorizedAdmin: boolean;
  authLoading: boolean;
  signInWithPassword: (email: string, password: string) => Promise<{ error?: string }>;
  signInWithGoogle: () => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const LOGIN_ATTEMPTS_KEY = 'aa_admin_login_attempts_v1';
const LOGIN_LIMIT = 5;
const LOGIN_WINDOW_MS = 60 * 60 * 1000;

function getRecentLocalLoginAttempts(): number[] {
  try {
    const raw = localStorage.getItem(LOGIN_ATTEMPTS_KEY);
    const attempts = raw ? (JSON.parse(raw) as number[]) : [];
    return Array.isArray(attempts)
      ? attempts.filter((timestamp) => Date.now() - timestamp < LOGIN_WINDOW_MS)
      : [];
  } catch {
    return [];
  }
}

function recordLocalLoginAttempt(): number[] {
  const attempts = [...getRecentLocalLoginAttempts(), Date.now()].slice(-LOGIN_LIMIT);
  try {
    localStorage.setItem(LOGIN_ATTEMPTS_KEY, JSON.stringify(attempts));
  } catch {
    // ignore storage restrictions
  }
  return attempts;
}

function clearLocalLoginAttempts(): void {
  try {
    localStorage.removeItem(LOGIN_ATTEMPTS_KEY);
  } catch {
    // ignore storage restrictions
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [dbAdminVerified, setDbAdminVerified] = useState<boolean | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(Boolean(supabase));

  const verifyAdminAgainstDatabase = useCallback(async (candidateUser: User | null) => {
    setDbAdminVerified(null);

    if (!candidateUser || !candidateUser.id || !candidateUser.email) {
      setDbAdminVerified(false);
      return;
    }

    const emailNormalized = candidateUser.email.trim().toLowerCase();
    // Immediate client-level rejection if not in explicit allowlist
    if (emailNormalized !== AUTHORIZED_ADMIN_EMAIL) {
      setDbAdminVerified(false);
      return;
    }

    if (!supabase) {
      setDbAdminVerified(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from('admin_users')
        .select('auth_user_id')
        .eq('auth_user_id', candidateUser.id)
        .maybeSingle();

      if (error) {
        console.error('Failed to verify administrator access with Supabase.', error);
        setDbAdminVerified(false);
        return;
      }

      const verified = data?.auth_user_id === candidateUser.id;
      setDbAdminVerified(verified);
      if (verified) {
        clearLocalLoginAttempts();
        void supabase.rpc('reset_admin_login_attempt', { p_email: emailNormalized });
      }
    } catch (error) {
      console.error('Unexpected error while verifying administrator access.', error);
      setDbAdminVerified(false);
    }
  }, []);

  useEffect(() => {
    if (!supabase) {
      setAuthLoading(false);
      return;
    }

    let mounted = true;

    supabase.auth.getSession().then(async ({ data }) => {
      if (!mounted) return;
      setSession(data.session);
      setUser(data.session?.user ?? null);
      await verifyAdminAgainstDatabase(data.session?.user ?? null);
      if (mounted) setAuthLoading(false);
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setUser(nextSession?.user ?? null);
      void verifyAdminAgainstDatabase(nextSession?.user ?? null);
    });

    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, [verifyAdminAgainstDatabase]);

  const signInWithPassword = useCallback(async (email: string, password: string) => {
    if (!supabase) {
      return { error: 'Supabase Auth is not configured. Check VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.' };
    }

    const cleanEmail = email.trim().toLowerCase();
    if (cleanEmail !== AUTHORIZED_ADMIN_EMAIL) {
      return {
        error: 'Access denied. Only the explicitly authorized administrator account may sign in.',
      };
    }

    if (getRecentLocalLoginAttempts().length >= LOGIN_LIMIT) {
      return { error: 'Too many login attempts. Please wait up to one hour and try again.' };
    }

    recordLocalLoginAttempt();

    const { data: serverLimit, error: limitError } = await supabase.rpc('check_admin_login_attempt', {
      p_email: cleanEmail,
    });
    if (!limitError && serverLimit && typeof serverLimit === 'object' && 'allowed' in serverLimit) {
      const limitResult = serverLimit as { allowed?: boolean; retry_after_seconds?: number };
      if (limitResult.allowed === false) {
        return {
          error: 'Too many login attempts. Please wait before trying again.',
        };
      }
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: cleanEmail,
      password,
    });

    if (error) {
      return { error: error.message };
    }

    if (data.user?.email?.toLowerCase() !== AUTHORIZED_ADMIN_EMAIL) {
      await supabase.auth.signOut();
      return { error: 'Unauthorized account. Signing out immediately.' };
    }

    clearLocalLoginAttempts();
    await supabase.rpc('reset_admin_login_attempt', { p_email: cleanEmail });
    return {};
  }, []);

  const signInWithGoogle = useCallback(async () => {
    if (!supabase) {
      return { error: 'Supabase Auth is not configured.' };
    }

    if (getRecentLocalLoginAttempts().length >= LOGIN_LIMIT) {
      return { error: 'Too many login attempts. Please wait up to one hour and try again.' };
    }

    recordLocalLoginAttempt();

    const { data: serverLimit, error: limitError } = await supabase.rpc('check_admin_login_attempt', {
      p_email: AUTHORIZED_ADMIN_EMAIL,
    });
    if (!limitError && serverLimit && typeof serverLimit === 'object' && 'allowed' in serverLimit) {
      const limitResult = serverLimit as { allowed?: boolean };
      if (limitResult.allowed === false) {
        return { error: 'Too many login attempts. Please wait before trying again.' };
      }
    }

    const redirectTo = `${window.location.origin}/admin`;
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo,
        queryParams: {
          prompt: 'select_account',
        },
      },
    });

    if (error) {
      return { error: error.message };
    }
    return {};
  }, []);

  const signOut = useCallback(async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    setSession(null);
    setUser(null);
    setDbAdminVerified(false);
  }, []);

  const isAuthorizedAdmin = Boolean(
    user?.email &&
      user.email.trim().toLowerCase() === AUTHORIZED_ADMIN_EMAIL &&
      dbAdminVerified === true
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      session,
      isAuthorizedAdmin,
      authLoading,
      signInWithPassword,
      signInWithGoogle,
      signOut,
    }),
    [authLoading, isAuthorizedAdmin, session, signInWithGoogle, signInWithPassword, signOut, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
