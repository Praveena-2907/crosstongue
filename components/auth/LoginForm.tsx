'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Loader } from '@/components/ui/Loader';
import { Toast } from '@/components/ui/Toast';
import { useAuth } from '@/hooks/useAuth';

type LoginValues = {
  email: string;
  password: string;
  rememberMe: boolean;
};

type LoginErrors = Partial<Record<'email' | 'password', string>>;

const initialValues: LoginValues = {
  email: '',
  password: '',
  rememberMe: true,
};

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function LoginForm() {
  const router = useRouter();
  const { loading, login } = useAuth();
  const [values, setValues] = useState<LoginValues>(initialValues);
  const [errors, setErrors] = useState<LoginErrors>({});
  const [feedback, setFeedback] = useState<{
    title: string;
    message: string;
    variant: 'error' | 'success';
  } | null>(null);

  function updateValue<K extends keyof LoginValues>(key: K, value: LoginValues[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function validate() {
    const nextErrors: LoginErrors = {};

    if (!values.email.trim()) {
      nextErrors.email = 'Email is required.';
    } else if (!validateEmail(values.email)) {
      nextErrors.email = 'Enter a valid email address.';
    }

    if (!values.password) {
      nextErrors.password = 'Password is required.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);

    if (!validate()) {
      return;
    }

    try {
      await login(values);
      setFeedback({
        title: 'Welcome back',
        message: 'Your session is ready. Redirecting to your dashboard.',
        variant: 'success',
      });
      router.push('/dashboard');
    } catch (error) {
      setFeedback({
        title: 'Unable to sign in',
        message:
          error instanceof Error
            ? error.message
            : 'Please check your credentials and try again.',
        variant: 'error',
      });
    }
  }

  return (
    <Card
      className="w-full max-w-md rounded-2xl border border-white/60 bg-white/95 p-0 shadow-xl shadow-indigo-950/10"
      content={
        <div className="space-y-6 p-6 sm:p-8">
          <div className="space-y-2">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-indigo-600">
              CrossTongue
            </p>
            <h1 className="text-2xl font-semibold text-slate-950">Sign in</h1>
            <p className="text-sm text-slate-500">
              Continue your learning journey with your saved progress.
            </p>
          </div>

          {feedback ? (
            <Toast
              message={feedback.message}
              title={feedback.title}
              variant={feedback.variant}
            />
          ) : null}

          {loading ? (
            <div className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
              <Loader size="small" />
              <span>Signing you in...</span>
            </div>
          ) : null}

          <form className="space-y-4" onSubmit={handleSubmit}>
            <Input
              autoComplete="email"
              error={errors.email}
              label="Email"
              placeholder="Enter your email"
              type="email"
              value={values.email}
              onChange={(event) => updateValue('email', event.target.value)}
            />
            <Input
              autoComplete="current-password"
              error={errors.password}
              label="Password"
              placeholder="Enter your password"
              type="password"
              value={values.password}
              onChange={(event) => updateValue('password', event.target.value)}
            />

            <label className="flex items-center gap-3 text-sm text-slate-600">
              <input
                checked={values.rememberMe}
                className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                type="checkbox"
                onChange={(event) =>
                  updateValue('rememberMe', event.target.checked)
                }
              />
              <span>Remember me</span>
            </label>

            <Button fullWidth loading={loading} type="submit" variant="primary">
              Continue
            </Button>
          </form>

          <p className="text-center text-sm text-slate-500">
            New to CrossTongue?{' '}
            <Link className="font-semibold text-indigo-600 hover:text-indigo-500" href="/register">
              Create an account
            </Link>
          </p>
        </div>
      }
    />
  );
}
