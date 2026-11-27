'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Building2,
  Eye,
  EyeOff,
  GraduationCap,
  Lock,
  Mail,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { DEMO_ACCOUNTS } from '@/lib/school-data';
import { UserRole } from '@/lib/school-types';
import { useSchool } from '@/lib/school-store';

import campusHero from '@/src/assets/images/campus_login_hero_1794875219224.jpg';

const ROLE_META: Record<
  UserRole,
  { label: string; shortDesc: string; icon: React.ElementType; demoEmail: string }
> = {
  student: {
    label: 'Student',
    shortDesc: 'Timetable, coursework submissions, and term grades',
    icon: GraduationCap,
    demoEmail: 'steve@group10academy.edu',
  },
  lecturer: {
    label: 'Lecturer',
    shortDesc: 'Class rosters, live attendance, and grading queue',
    icon: BookOpen,
    demoEmail: 'j.vance@group10academy.edu',
  },
  admin: {
    label: 'Administrator',
    shortDesc: 'Directory records, room scheduling, and fee ledger',
    icon: Building2,
    demoEmail: 'e.rostova@group10academy.edu',
  },
};

export function LoginScreen() {
  const router = useRouter();
  const {
    isHydrated,
    currentUser,
    sessionExpiredNotice,
    clearSessionExpiredNotice,
    login,
    loginAsRole,
  } = useSchool();

  const [selectedRole, setSelectedRole] = useState<UserRole>('student');
  const [email, setEmail] = useState('steve@group10academy.edu');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isHydrated && currentUser) {
      router.replace(`/${currentUser.role}`);
    }
  }, [isHydrated, currentUser, router]);

  const handleSelectRole = (role: UserRole) => {
    setSelectedRole(role);
    setEmail(ROLE_META[role].demoEmail);
    setPassword('password123');
    setErrorMsg(null);
    setFieldErrors({});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    clearSessionExpiredNotice();

    const nextFieldErrors: { email?: string; password?: string } = {};
    if (!email.trim()) {
      nextFieldErrors.email = 'Institutional email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextFieldErrors.email = 'Enter a valid institutional email address.';
    }
    if (!password) {
      nextFieldErrors.password = 'Password is required.';
    }

    if (nextFieldErrors.email || nextFieldErrors.password) {
      setFieldErrors(nextFieldErrors);
      setErrorMsg('Please fill in all required sign-in fields.');
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    const result = login(email, password, selectedRole);
    if (!result.ok || !result.role) {
      setErrorMsg(result.error || 'Unable to sign in.');
      setIsSubmitting(false);
      return;
    }

    router.push(`/${result.role}`);
  };

  const handleInstantRoleLogin = (role: UserRole) => {
    setErrorMsg(null);
    setFieldErrors({});
    clearSessionExpiredNotice();
    loginAsRole(role);
    router.push(`/${role}`);
  };

  return (
    <div className="min-h-screen bg-surface text-ink lg:grid lg:grid-cols-12">
      {/* Left Institutional Visual Panel */}
      <section className="relative flex min-h-[220px] flex-col justify-between overflow-hidden bg-ink lg:col-span-5 lg:min-h-screen xl:col-span-6">
        <Image
          src={campusHero}
          alt="Group 10 Academy sunlit university atrium and library"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
          referrerPolicy="no-referrer"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0b1c30]/95 via-[#0b1c30]/55 to-[#0b1c30]/35"
        />

        <div className="relative z-10 flex items-center justify-between px-6 pt-6 sm:px-10 sm:pt-8">
          <div className="flex items-center gap-2.5 text-white">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-bright text-white">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </div>
            <span className="font-display text-lg font-bold tracking-tight">
              Group 10 Academy
            </span>
          </div>
          <span className="text-xs font-medium text-white/85">Semester 1</span>
        </div>

        <div className="relative z-10 px-6 pb-8 pt-10 sm:px-10 sm:pb-12">
          <h1 className="max-w-lg font-display text-2xl font-bold tracking-tight text-white sm:text-4xl sm:leading-tight [text-wrap:balance]">
            One institutional workspace for scholars, faculty, and registrars.
          </h1>
          <p className="mt-3 hidden max-w-md text-sm leading-relaxed text-white/85 sm:block">
            Sign in with your institutional credentials to enter your role-verified academic dashboard with live coursework, attendance, and operational records.
          </p>

          <div className="mt-6 hidden grid-cols-3 gap-6 border-t border-white/20 pt-6 sm:grid max-w-lg">
            <div>
              <p className="font-display text-xl font-bold text-white tabular-nums">1,842</p>
              <p className="text-xs text-white/75">Enrolled Students</p>
            </div>
            <div>
              <p className="font-display text-xl font-bold text-white tabular-nums">94</p>
              <p className="text-xs text-white/75">Active Faculty</p>
            </div>
            <div>
              <p className="font-display text-xl font-bold text-white tabular-nums">3 Roles</p>
              <p className="text-xs text-white/75">Guarded Portals</p>
            </div>
          </div>
        </div>
      </section>

      {/* Right Sign-In Form & Role Router */}
      <section className="flex flex-col justify-center px-4 py-8 sm:px-10 lg:col-span-7 lg:px-14 xl:col-span-6">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto w-full max-w-[480px]"
        >
          <div className="mb-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-primary">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Role-Based Portal Authentication</span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Sign in to your portal
            </h2>
            <p className="mt-1.5 text-sm text-ink-variant">
              Select your institutional role below or enter your assigned credentials.
            </p>
          </div>

          {/* Interactive Role Selector Tabs */}
          <div
            role="tablist"
            aria-label="Institutional Role"
            className="mb-6 grid grid-cols-3 gap-1.5 rounded-xl border border-outline-variant/80 bg-surface-low p-1.5"
          >
            {(['student', 'lecturer', 'admin'] as UserRole[]).map((role) => {
              const Icon = ROLE_META[role].icon;
              const isSelected = selectedRole === role;
              return (
                <button
                  key={role}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectRole(role)}
                  className={`flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors sm:text-sm whitespace-nowrap ${
                    isSelected
                      ? 'bg-surface-lowest text-primary shadow-sm border border-outline-variant/50'
                      : 'text-ink-variant hover:text-ink'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{ROLE_META[role].label}</span>
                </button>
              );
            })}
          </div>

          {/* Credentials Form */}
          <form
            noValidate
            onSubmit={handleSubmit}
            className="space-y-4 rounded-xl border border-outline-variant bg-surface-lowest p-6 sm:p-7"
          >
            <div className="pb-1">
              <p className="text-xs font-medium text-ink-variant">
                {ROLE_META[selectedRole].shortDesc}
              </p>
            </div>

            {sessionExpiredNotice && !errorMsg && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-lg border border-[#f4dbac] bg-[#fef6e6] p-3 text-xs font-medium text-[#9a5b00]"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Your session has expired for security. Please sign in again.</span>
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-lg border border-[#f4b8b2] bg-error-container/60 p-3 text-xs font-medium text-error"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div>
              <label
                htmlFor="login-email"
                className="mb-1.5 block text-xs font-semibold text-ink"
              >
                Institutional Email
              </label>
              <div className="relative">
                <Mail
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-outline"
                  aria-hidden="true"
                />
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: undefined }));
                  }}
                  placeholder="name@group10academy.edu"
                  className={`min-h-[44px] w-full rounded-lg border bg-surface px-10 py-2.5 text-sm text-ink placeholder:text-outline focus:bg-surface-lowest focus:outline-none focus:ring-2 ${
                    fieldErrors.email
                      ? 'border-error focus:border-error focus:ring-error/20'
                      : 'border-outline-variant focus:border-primary focus:ring-primary/20'
                  }`}
                />
              </div>
              {fieldErrors.email && (
                <p className="mt-1 text-xs font-medium text-error">{fieldErrors.email}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="mb-1.5 block text-xs font-semibold text-ink"
              >
                Password
              </label>
              <div className="relative">
                <Lock
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-outline"
                  aria-hidden="true"
                />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (fieldErrors.password) setFieldErrors((p) => ({ ...p, password: undefined }));
                  }}
                  placeholder="Enter password"
                  className={`min-h-[44px] w-full rounded-lg border bg-surface pl-10 pr-11 py-2.5 text-sm text-ink placeholder:text-outline focus:bg-surface-lowest focus:outline-none focus:ring-2 ${
                    fieldErrors.password
                      ? 'border-error focus:border-error focus:ring-error/20'
                      : 'border-outline-variant focus:border-primary focus:ring-primary/20'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-1.5 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md text-outline hover:bg-surface-low hover:text-ink"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
              {fieldErrors.password && (
                <p className="mt-1 text-xs font-medium text-error">{fieldErrors.password}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-bright disabled:opacity-60"
            >
              <span>Continue to {ROLE_META[selectedRole].label} Portal</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>

          {/* Direct Demo Actor Access */}
          <div className="mt-6">
            <div className="mb-3 flex items-center justify-between text-xs text-ink-variant">
              <span className="font-semibold text-ink">Quick Demo Access</span>
              <span className="font-mono">Password: password123</span>
            </div>

            <div className="space-y-2">
              {DEMO_ACCOUNTS.map((acct) => {
                const Icon = ROLE_META[acct.role].icon;
                return (
                  <button
                    key={acct.id}
                    type="button"
                    onClick={() => handleInstantRoleLogin(acct.role)}
                    className="flex min-h-[52px] w-full items-center justify-between gap-3 rounded-lg border border-outline-variant/80 bg-surface-lowest px-4 py-2.5 text-left transition-colors hover:border-primary hover:bg-surface-low"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-surface-container text-primary">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-ink">
                          {acct.name}
                          <span className="ml-2 text-xs font-normal text-ink-variant">
                            · {ROLE_META[acct.role].label}
                          </span>
                        </p>
                        <p className="truncate font-mono text-xs text-ink-variant">
                          {acct.email}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary whitespace-nowrap shrink-0">
                      <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Enter</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
