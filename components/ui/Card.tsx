import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from './utils';

export type CardProps = Omit<HTMLAttributes<HTMLDivElement>, 'content' | 'title'> & {
  title?: ReactNode;
  subtitle?: ReactNode;
  content?: ReactNode;
  footer?: ReactNode;
};

export function Card({
  children,
  className,
  content,
  footer,
  subtitle,
  title,
  ...props
}: CardProps) {
  const body = content ?? children;

  return (
    <article
      className={cn(
        'w-full rounded-xl border border-[#C4AB82]/45 bg-[#F9F3ED]/90 p-5 shadow-sm shadow-[#C4AB82]/20 backdrop-blur-sm',
        className,
      )}
      {...props}
    >
      {title || subtitle ? (
        <header className="border-b border-slate-100 pb-4">
          {title ? <h3 className="text-base font-semibold text-[#220707]">{title}</h3> : null}
          {subtitle ? (
            <p className="mt-1 text-sm text-[#531C22]/70">{subtitle}</p>
          ) : null}
        </header>
      ) : null}
      {body ? <div className={cn(title || subtitle ? 'pt-4' : '')}>{body}</div> : null}
      {footer ? (
        <footer className="mt-4 border-t border-slate-100 pt-4">{footer}</footer>
      ) : null}
    </article>
  );
}
