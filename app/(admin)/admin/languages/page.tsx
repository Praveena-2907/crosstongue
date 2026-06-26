import { LanguageToggle } from '@/components/admin/LanguageToggle';
import { Card } from '@/components/ui/Card';

export default function AdminLanguagesPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-[#C0582A]">Availability</p>
        <h2 className="mt-2 text-2xl font-semibold text-[#220707]">Language Management</h2>
        <p className="mt-2 text-sm text-[#531C22]/75">
          Toggle mock language availability for learner-facing language selection.
        </p>
      </div>
      <Card className="rounded-lg border-[#C4AB82]/45 bg-[#E7D8CA]/55 shadow-sm shadow-[#C4AB82]/20" content={<LanguageToggle />} />
    </div>
  );
}
