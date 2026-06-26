'use client';

import { useState } from 'react';
import { cn } from '@/components/ui/utils';

type LanguageState = {
  code: string;
  name: string;
  active: boolean;
};

const initialLanguages: LanguageState[] = [
  { code: 'ta', name: 'Tamil', active: true },
  { code: 'en', name: 'English', active: true },
  { code: 'hi', name: 'Hindi', active: true },
  { code: 'te', name: 'Telugu', active: false },
  { code: 'ja', name: 'Japanese', active: false },
];

export function LanguageToggle() {
  const [languages, setLanguages] = useState(initialLanguages);

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {languages.map((language) => (
        <div
          className="rounded-lg border border-[#C4AB82]/50 bg-[#F9F3ED] p-4 shadow-sm shadow-[#C4AB82]/15 transition hover:border-[#C0582A]/55"
          key={language.code}
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="font-semibold text-[#220707]">{language.name}</p>
              <p className="mt-1 text-sm uppercase tracking-wide text-[#531C22]/60">{language.code}</p>
            </div>
            <button
              aria-pressed={language.active}
              className={cn(
                'relative h-7 w-12 rounded-full border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C0582A] focus-visible:ring-offset-2',
                language.active ? 'border-[#C0582A] bg-[#C0582A]' : 'border-[#C4AB82] bg-[#E7D8CA]',
              )}
              type="button"
              onClick={() =>
                setLanguages((current) =>
                  current.map((item) =>
                    item.code === language.code ? { ...item, active: !item.active } : item,
                  ),
                )
              }
            >
              <span
                className={cn(
                  'absolute top-1 h-5 w-5 rounded-full bg-[#F9F3ED] shadow transition',
                  language.active ? 'left-6' : 'left-1',
                )}
              />
              <span className="sr-only">
                {language.active ? 'Deactivate' : 'Activate'} {language.name}
              </span>
            </button>
          </div>
          <p className="mt-4 text-sm text-[#531C22]/75">
            {language.active ? 'Available to learners' : 'Hidden from learner selection'}
          </p>
        </div>
      ))}
    </div>
  );
}
