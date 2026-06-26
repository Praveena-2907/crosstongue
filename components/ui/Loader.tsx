import { cn } from './utils';

const loaderSizes = {
  small: 'h-4 w-4 border-2',
  medium: 'h-6 w-6 border-2',
  large: 'h-10 w-10 border-[3px]',
} as const;

export type LoaderSize = keyof typeof loaderSizes;

type LoaderProps = {
  size?: LoaderSize;
  className?: string;
  label?: string;
};

export function Loader({
  size = 'medium',
  className,
  label = 'Loading',
}: LoaderProps) {
  return (
    <span
      className={cn('inline-flex items-center justify-center', className)}
      role="status"
      aria-label={label}
    >
      <span
        aria-hidden="true"
        className={cn(
          'inline-block animate-spin rounded-full border-indigo-200 border-t-indigo-600',
          loaderSizes[size],
        )}
      />
    </span>
  );
}
