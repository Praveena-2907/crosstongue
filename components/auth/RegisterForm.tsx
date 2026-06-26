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

type RegisterValues = {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

type RegisterErrors = Partial<
  Record<'fullName' | 'email' | 'password' | 'confirmPassword', string>
>;

const initialValues: RegisterValues = {
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
};

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function RegisterForm() {
  const router = useRouter();
  const { loading, register } = useAuth();
  const [values, setValues] = useState<RegisterValues>(initialValues);
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [feedback, setFeedback] = useState<{
    title: string;
    message: string;
    variant: 'error' | 'success';
  } | null>(null);

  function updateValue<K extends keyof RegisterValues>(
    key: K,
    value: RegisterValues[K],
  ) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function validate() {
    const nextErrors: RegisterErrors = {};

    if (!values.fullName.trim()) {
      nextErrors.fullName = 'Full name is required.';
    }

    if (!values.email.trim()) {
      nextErrors.email = 'Email is required.';
    } else if (!validateEmail(values.email)) {
      nextErrors.email = 'Enter a valid email address.';
    }

    if (!values.password) {
      nextErrors.password = 'Password is required.';
    } else if (values.password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters.';
    }

    if (!values.confirmPassword) {
      nextErrors.confirmPassword = 'Confirm your password.';
    } else if (values.confirmPassword !== values.password) {
      nextErrors.confirmPassword = 'Passwords do not match.';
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
      const result = await register({
        fullName: values.fullName,
        email: values.email,
        password: values.password,
      });

      setFeedback({
        title: 'Account created',
        message: result.message,
        variant: 'success',
      });

      window.setTimeout(() => {
        router.push('/login');
      }, 1200);
    } catch (error) {
      setFeedback({
        title: 'Unable to register',
        message:
          error instanceof Error
            ? error.message
            : 'Please review your details and try again.',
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
            <h1 className="text-2xl font-semibold text-slate-950">Create account</h1>
            <p className="text-sm text-slate-500">
              Set up your profile and get ready to learn across scripts and sounds.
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
              <span>Creating your account...</span>
            </div>
          ) : null}

          <form className="space-y-4" onSubmit={handleSubmit}>
            <Input
              autoComplete="name"
              error={errors.fullName}
              label="Full Name"
              placeholder="Enter your full name"
              value={values.fullName}
              onChange={(event) => updateValue('fullName', event.target.value)}
            />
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
              autoComplete="new-password"
              error={errors.password}
              helperText="Use at least 8 characters."
              label="Password"
              placeholder="Create a password"
              type="password"
              value={values.password}
              onChange={(event) => updateValue('password', event.target.value)}
            />
            <Input
              autoComplete="new-password"
              error={errors.confirmPassword}
              label="Confirm Password"
              placeholder="Confirm your password"
              type="password"
              value={values.confirmPassword}
              onChange={(event) =>
                updateValue('confirmPassword', event.target.value)
              }
            />

            <Button fullWidth loading={loading} type="submit" variant="primary">
              Create account
            </Button>
          </form>

          <p className="text-center text-sm text-slate-500">
            Already have an account?{' '}
            <Link className="font-semibold text-indigo-600 hover:text-indigo-500" href="/login">
              Sign in
            </Link>
          </p>
        </div>
      }
    />
  );
}
