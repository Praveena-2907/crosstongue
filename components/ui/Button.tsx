import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Loader } from './Loader';
import { cn } from './utils';

const buttonVariants = {
  primary:
    'bg-[#C0582A] text-[#F9F3ED] shadow-sm shadow-[#C0582A]/25 hover:bg-[#A94D26] focus-visible:ring-[#C0582A]',
  secondary:
    'bg-[#E7D8CA] text-[#531C22] hover:bg-[#DCC9B8] focus-visible:ring-[#C4AB82]',
  outline:
    'border border-[#C4AB82] bg-[#F9F3ED] text-[#531C22] hover:border-[#C0582A] hover:bg-[#E7D8CA] focus-visible:ring-[#C4AB82]',
  danger:
    'bg-[#531C22] text-[#F9F3ED] shadow-sm hover:bg-[#3B1116] focus-visible:ring-[#531C22]',
} as const;

export type ButtonVariant = keyof typeof buttonVariants;

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  loading?: boolean;
  icon?: ReactNode;
  fullWidth?: boolean;
};

export function Button({
  children,
  className,
  disabled,
  fullWidth = false,
  icon,
  loading = false,
  type = 'button',
  variant = 'primary',
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <button
      className={cn(
        'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60',
        buttonVariants[variant],
        fullWidth && 'w-full',
        className,
      )}
      disabled={isDisabled}
      type={type}
      {...props}
    >
      {loading ? <Loader size="small" label="Loading button content" /> : null}
      {!loading && icon ? <span aria-hidden="true">{icon}</span> : null}
      <span>{children}</span>
    </button>
  );
}
