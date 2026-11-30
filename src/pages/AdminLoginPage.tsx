import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Loader2, Lock, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { AUTHORIZED_ADMIN_EMAIL } from '../lib/supabase';

export const AdminLoginPage: React.FC = () => {
  const { user, isAuthorizedAdmin, authLoading, signInWithPassword, signInWithGoogle, signOut } =
    useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    document.title = 'Administrator Sign-In | Adebowale Adeyinka';
    if (!authLoading && isAuthorizedAdmin) {
      navigate('/admin', { replace: true });
    }
  }, [authLoading, isAuthorizedAdmin, navigate]);

  const handlePasswordSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    const { error } = await signInWithPassword(email, password);
    setSubmitting(false);

    if (error) {
      setErrorMsg(error);
    } else {
      navigate('/admin', { replace: true });
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMsg(null);
    setSubmitting(true);
    const { error } = await signInWithGoogle();
    if (error) {
      setSubmitting(false);
      setErrorMsg(error);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#F7F4EE] px-5 py-10 paper-grain">
      <div className="mx-auto w-full max-w-6xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.18em] text-[#55524C] hover:text-[#1E3BB8]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Public Portfolio</span>
        </Link>
      </div>

      <main className="mx-auto w-full max-w-md my-10">
        <div className="rounded-[26px] border border-[#E4DFD3] bg-[#FCFBF8] p-8 sm:p-10 shadow-md">
          <div className="flex items-center justify-between">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1E3BB8]/10 text-[#1E3BB8]">
              <Lock className="w-5 h-5" />
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2EEE5] px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#55524C]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#1E3BB8]" />
              Supabase Auth + RLS
            </span>
          </div>

          <h1 className="mt-5 font-editorial text-3xl sm:text-4xl text-[#171719]">
            Administrator Sign-In
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-[#55524C] leading-relaxed">
            Restricted strictly to the authorized portfolio owner. Public self-registration is
            permanently disabled.
          </p>

          {/* Unauthorized Signed-in Account Warning */}
          {user && !isAuthorizedAdmin && !authLoading && (
            <div className="mt-5 rounded-xl border border-red-300 bg-red-50 p-4 text-xs text-red-950 space-y-2">
              <p className="font-semibold">Unauthorized Account ({user.email})</p>
              <p>
                Only <strong>{AUTHORIZED_ADMIN_EMAIL}</strong> is authorized to access administrative
                controls.
              </p>
              <button
                type="button"
                onClick={() => void signOut()}
                className="rounded-lg bg-red-800 px-3 py-1.5 text-white font-semibold cursor-pointer"
              >
                Sign out of this account
              </button>
            </div>
          )}

          {errorMsg && (
            <div className="mt-5 rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-950 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Google OAuth Button */}
          <div className="mt-6">
            <button
              type="button"
              disabled={submitting}
              onClick={handleGoogleSignIn}
              className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl border border-[#D8D1C2] bg-white px-4 py-3 text-xs font-semibold text-[#171719] hover:border-[#1E3BB8] transition-colors cursor-pointer disabled:opacity-60"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                />
              </svg>
              <span>Continue with Google</span>
            </button>
          </div>

          <div className="my-5 flex items-center gap-3 text-[10.5px] font-mono-tech uppercase tracking-[0.16em] text-[#868279]">
            <span className="h-[1px] flex-1 bg-[#E5DFD3]" />
            <span>or email &amp; password</span>
            <span className="h-[1px] flex-1 bg-[#E5DFD3]" />
          </div>

          {/* Email + Password Form */}
          <form onSubmit={handlePasswordSignIn} className="space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="block font-mono-tech text-[10.5px] uppercase tracking-[0.15em] text-[#4D4A43] mb-1.5"
              >
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={AUTHORIZED_ADMIN_EMAIL}
                className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#171719] focus:border-[#1E3BB8] focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block font-mono-tech text-[10.5px] uppercase tracking-[0.15em] text-[#4D4A43] mb-1.5"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#171719] focus:border-[#1E3BB8] focus:bg-white"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1E3BB8] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white hover:bg-[#152B8C] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Verifying...</span>
                </>
              ) : (
                <span>Sign In to Dashboard</span>
              )}
            </button>
          </form>
        </div>
      </main>

      <p className="text-center font-mono-tech text-[10.5px] uppercase tracking-[0.16em] text-[#868279]">
        Protected by Supabase Auth &amp; PostgreSQL Row Level Security
      </p>
    </div>
  );
};
