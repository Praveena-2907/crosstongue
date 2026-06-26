'use client';

import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useProgress } from '@/hooks/useProgress';

export default function HomePage() {
  const router = useRouter();
  const { languageCatalog, setLanguage } = useProgress();

  const availableLanguages = languageCatalog.filter((lang) => lang.available);
  const futureLanguages = languageCatalog.filter((lang) => !lang.available);

  const handleSelectLanguage = (languageCode: string) => {
    setLanguage(languageCode as typeof languageCatalog[0]['code']);
    router.push('/map');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-indigo-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-16 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-indigo-950 sm:text-5xl lg:text-6xl">
            🌍 Welcome to CrossTongue
          </h1>
          <p className="mt-4 text-lg text-slate-600 sm:text-xl">
            Select a language to begin your gamified learning journey
          </p>
        </div>

        {/* Available Languages Section */}
        <div className="mb-16">
          <h2 className="mb-8 text-2xl font-bold text-indigo-950 sm:text-3xl">
            📚 Start Learning
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
            {availableLanguages.map((language) => (
              <Card
                key={language.code}
                className="transition-all duration-300 hover:shadow-xl hover:scale-105"
              >
                <div className="flex flex-col gap-6">
                  {/* Language Header */}
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-2xl font-bold text-indigo-950 sm:text-3xl">
                        {language.name}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">
                        {language.totalModules} modules available
                      </p>
                    </div>
                    <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-100 to-purple-100 text-3xl font-bold text-indigo-900">
                      {language.iconLabel}
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-700">
                        Progress
                      </span>
                      <span className="text-sm font-semibold text-indigo-600">
                        {language.progressPercent}%
                      </span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200">
                      <div
                        className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500"
                        style={{ width: `${language.progressPercent}%` }}
                      />
                    </div>
                  </div>

                  {/* Continue Learning Button */}
                  <Button
                    variant="primary"
                    className="w-full"
                    onClick={() => handleSelectLanguage(language.code)}
                  >
                    {language.progressPercent > 0 ? 'Continue Learning' : 'Start Learning'}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Future Languages Section */}
        {futureLanguages.length > 0 && (
          <div>
            <h2 className="mb-8 text-2xl font-bold text-indigo-950 sm:text-3xl">
              🔜 Coming Soon
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {futureLanguages.map((language) => (
                <Card
                  key={language.code}
                  className="opacity-60"
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-xl font-bold text-slate-600 sm:text-2xl">
                          {language.name}
                        </h3>
                        <p className="mt-1 text-sm text-slate-500">
                          Coming in future update
                        </p>
                      </div>
                      <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-slate-100 text-2xl font-bold text-slate-400">
                        {language.iconLabel}
                      </div>
                    </div>
                    <Button variant="outline" disabled className="w-full">
                      Unavailable
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Features Section */}
        <div className="mt-20 rounded-xl bg-gradient-to-r from-indigo-100 to-purple-100 p-8 sm:p-12">
          <h2 className="mb-8 text-2xl font-bold text-indigo-950 sm:text-3xl">
            🎮 Features
          </h2>
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="flex gap-3">
              <span className="text-2xl">📍</span>
              <div>
                <h3 className="font-semibold text-indigo-950">Progress Map</h3>
                <p className="text-sm text-slate-700">
                  Visual progression path with locked/unlocked modules
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-2xl">🧑</span>
              <div>
                <h3 className="font-semibold text-indigo-950">Avatar Tracking</h3>
                <p className="text-sm text-slate-700">
                  See your progress position on the learning map
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-2xl">🔓</span>
              <div>
                <h3 className="font-semibold text-indigo-950">Sequential Learning</h3>
                <p className="text-sm text-slate-700">
                  Unlock new modules by completing current ones
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
