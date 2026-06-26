import { forwardRef, useId } from 'react';
import type { InputHTMLAttributes } from 'react';
import { cn } from './utils';

export type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> & {
  label?: string;
  helperText?: string;
  error?: string;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, disabled, error, helperText, id, label, ...props },
  ref,
) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helperId = helperText ? `${inputId}-helper` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;

  return (
    <div className="flex w-full flex-col gap-2">
      {label ? (
        <label
          className="text-sm font-medium text-slate-800"
          htmlFor={inputId}
        >
          {label}
        </label>
      ) : null}
      <input
        ref={ref}
        id={inputId}
        aria-describedby={[helperId, errorId].filter(Boolean).join(' ') || undefined}
        aria-invalid={Boolean(error)}
        className={cn(
          'w-full rounded-lg border bg-[#F9F3ED] px-4 py-3 text-sm text-[#220707] outline-none transition placeholder:text-[#531C22]/40 focus:ring-2 focus:ring-offset-1 disabled:cursor-not-allowed disabled:bg-[#E7D8CA] disabled:text-[#531C22]/50',
          error
            ? 'border-rose-400 focus:border-rose-400 focus:ring-rose-200'
            : 'border-[#C4AB82] focus:border-[#C0582A] focus:ring-[#C4AB82]/45',
          className,
        )}
        disabled={disabled}
        {...props}
      />
      {error ? (
        <p className="text-sm text-rose-600" id={errorId}>
          {error}
        </p>
      ) : helperText ? (
        <p className="text-sm text-slate-500" id={helperId}>
          {helperText}
        </p>
      ) : null}
    </div>
  );
});
