import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from './utils';

const badgeVariants = {
  silver: 'border-[#C4AB82] bg-[#E7D8CA] text-[#531C22]',
  gold: 'border-[#C0582A] bg-[#C0582A]/15 text-[#531C22]',
  neutral: 'border-[#531C22] bg-[#531C22]/10 text-[#531C22]',
} as const;

export type BadgeVariant = keyof typeof badgeVariants;

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  label?: ReactNode;
  variant?: BadgeVariant;
};

export function Badge({
  children,
  className,
  label,
  variant = 'neutral',
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center justify-center rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wide',
        badgeVariants[variant],
        className,
      )}
      {...props}
    >
      {label ?? children}
    </span>
  );
}
