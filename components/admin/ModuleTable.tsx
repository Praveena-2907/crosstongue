'use client';

import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

type ModuleStatus = 'Published' | 'Draft' | 'Review';

type AdminModule = {
  id: string;
  title: string;
  language: string;
  status: ModuleStatus;
  lessonCount: number;
};

const modules: AdminModule[] = [
  { id: 'mod-1', title: 'Tamil Script Foundations', language: 'Tamil', status: 'Published', lessonCount: 12 },
  { id: 'mod-2', title: 'Everyday Hindi Phrases', language: 'Hindi', status: 'Published', lessonCount: 10 },
  { id: 'mod-3', title: 'Telugu Sound Practice', language: 'Telugu', status: 'Review', lessonCount: 8 },
  { id: 'mod-4', title: 'Japanese Kana Starter', language: 'Japanese', status: 'Draft', lessonCount: 14 },
  { id: 'mod-5', title: 'English Pronunciation Lab', language: 'English', status: 'Published', lessonCount: 9 },
];

export function ModuleTable() {
  return (
    <div className="overflow-x-auto rounded-lg border border-[#C4AB82]/50">
      <table className="min-w-[52rem] w-full divide-y divide-[#C4AB82]/45 text-left text-sm">
        <thead className="bg-[#531C22] text-xs uppercase tracking-wide text-[#F9F3ED]">
          <tr>
            <th className="px-4 py-3 font-semibold">Module Name</th>
            <th className="px-4 py-3 font-semibold">Language</th>
            <th className="px-4 py-3 font-semibold">Status</th>
            <th className="px-4 py-3 font-semibold">Lessons</th>
            <th className="px-4 py-3 font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#C4AB82]/35 bg-[#F9F3ED]">
          {modules.map((module) => (
            <tr className="transition hover:bg-[#E7D8CA]/65" key={module.id}>
              <td className="px-4 py-4 font-medium text-[#220707]">{module.title}</td>
              <td className="px-4 py-4 text-[#531C22]/75">{module.language}</td>
              <td className="px-4 py-4">
                <Badge variant={module.status === 'Published' ? 'neutral' : module.status === 'Review' ? 'gold' : 'silver'}>
                  {module.status}
                </Badge>
              </td>
              <td className="px-4 py-4 text-[#531C22]">{module.lessonCount}</td>
              <td className="px-4 py-4">
                <div className="flex flex-wrap gap-2">
                  <Button className="min-h-9 px-3 py-2" variant="outline">
                    View
                  </Button>
                  <Button className="min-h-9 px-3 py-2" variant="outline">
                    Edit
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
