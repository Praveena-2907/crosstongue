import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from './utils';

const toastVariants = {
  success: 'border-emerald-200 bg-emerald-50 text-emerald-900',
  error: 'border-rose-200 bg-rose-50 text-rose-900',
  warning: 'border-amber-200 bg-amber-50 text-amber-900',
  info: 'border-indigo-200 bg-indigo-50 text-indigo-900',
} as const;

export type ToastVariant = keyof typeof toastVariants;

export type ToastProps = HTMLAttributes<HTMLDivElement> & {
  title?: ReactNode;
  message: ReactNode;
  variant?: ToastVariant;
};

export function Toast({
  className,
  message,
  title,
  variant = 'info',
  ...props
}: ToastProps) {
  return (
    <div
      className={cn(
        'w-full rounded-xl border p-4 shadow-sm sm:max-w-sm',
        toastVariants[variant],
        className,
      )}
      role={variant === 'error' || variant === 'warning' ? 'alert' : 'status'}
      {...props}
    >
      {title ? <p className="text-sm font-semibold">{title}</p> : null}
      <p className={cn('text-sm', title && 'mt-1')}>{message}</p>
    </div>
  );
}
