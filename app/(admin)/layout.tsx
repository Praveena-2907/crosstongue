import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { NotificationBell } from '@/components/layout/NotificationBell';

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <section className="min-h-screen bg-[#F9F3ED]">
      <div className="lg:flex">
        <AdminSidebar />
        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-20 border-b border-[#C4AB82]/45 bg-[#F9F3ED]/90 px-4 py-4 backdrop-blur sm:px-6">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-[#C0582A]">
                  MVP administration
                </p>
                <h1 className="text-xl font-semibold text-[#220707]">Content and operations</h1>
              </div>
              <NotificationBell />
            </div>
          </header>
          <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:py-8">{children}</main>
        </div>
      </div>
    </section>
  );
}
