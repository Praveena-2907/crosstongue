export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <section className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.22),_transparent_40%),linear-gradient(180deg,_#f8fafc_0%,_#eef2ff_48%,_#f8fafc_100%)] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-6xl items-center justify-center">
        <div className="grid w-full gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="hidden space-y-6 lg:block">
            <div className="inline-flex rounded-full border border-amber-300/80 bg-amber-100/70 px-4 py-1 text-sm font-semibold text-amber-900">
              CrossTongue
            </div>
            <div className="max-w-xl space-y-5">
              <h1 className="text-4xl font-semibold leading-tight text-slate-950">
                Learn languages through sound, script, and steady momentum.
              </h1>
              <p className="text-lg text-slate-600">
                Authentication is ready for learners, editors, and admins with a
                clean entry point for the next product phase.
              </p>
            </div>
            <div className="grid max-w-lg gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/60 bg-white/70 p-4 shadow-sm">
                <p className="text-sm font-semibold text-slate-900">Three roles</p>
                <p className="mt-2 text-sm text-slate-500">
                  Learner, Editor, and Admin access patterns are supported.
                </p>
              </div>
              <div className="rounded-2xl border border-white/60 bg-white/70 p-4 shadow-sm">
                <p className="text-sm font-semibold text-slate-900">JWT flow</p>
                <p className="mt-2 text-sm text-slate-500">
                  Client session persistence and middleware protection are wired in.
                </p>
              </div>
            </div>
          </div>

          <div className="flex justify-center">{children}</div>
        </div>
      </div>
    </section>
  );
}
