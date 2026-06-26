'use client';

import { useEffect, useId } from 'react';
import type { MouseEvent, ReactNode } from 'react';
import { cn } from './utils';

export type ModalProps = {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
};

export function Modal({
  children,
  className,
  footer,
  onClose,
  open,
  title,
}: ModalProps) {
  const titleId = useId();

  useEffect(() => {
    if (!open) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, open]);

  if (!open) {
    return null;
  }

  function handleBackdropClick(event: MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) {
      onClose();
    }
  }

  return (
    <div
      aria-modal="true"
      aria-labelledby={title ? titleId : undefined}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 px-4 py-6"
      role="dialog"
      onClick={handleBackdropClick}
    >
      <div
        className={cn(
          'w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl shadow-slate-900/20',
          className,
        )}
      >
        {title ? (
          <header className="border-b border-slate-100 pb-4">
            <h2 className="text-lg font-semibold text-slate-950" id={titleId}>
              {title}
            </h2>
          </header>
        ) : null}
        <div className={cn('text-sm text-slate-700', title ? 'pt-4' : '')}>
          {children}
        </div>
        {footer ? (
          <footer className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-4">
            {footer}
          </footer>
        ) : null}
      </div>
    </div>
  );
}
