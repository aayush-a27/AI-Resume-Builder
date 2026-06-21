import { BriefcaseBusiness, Plus, Trash2 } from 'lucide-react';
import { Button, Input, Textarea } from '@/components/ui';
import { useResume } from '@/context/ResumeContext';
import { makeId } from '@/utils/helpers';

const blank = () => ({ id: makeId('exp'), role: '', company: '', location: '', startDate: '', endDate: '', current: false, description: '' });

export function ExperienceForm() {
  const { resume, updateSection } = useResume();
  const update = (id, field, value) => updateSection('experience', (items) => items.map((item) => item.id === id ? { ...item, [field]: value } : item));
  const remove = (id) => updateSection('experience', (items) => items.filter((item) => item.id !== id));

  const handleCurrentToggle = (id, checked) => {
    updateSection('experience', (items) =>
      items.map((item) =>
        item.id === id ? { ...item, current: checked, ...(checked ? { endDate: '' } : {}) } : item
      )
    );
  };

  return (
    <div>
      <div className="mb-7">
        <h2 className="font-display text-2xl font-extrabold">Show what you've done</h2>
        <p className="mt-2 text-sm leading-6 text-slate-500">Focus on outcomes, scope, and the difference your work made.</p>
      </div>
      <div className="space-y-5">
        {resume.experience.map((item, index) => (
          <div key={item.id} className="rounded-2xl border bg-slate-50/70 p-4 dark:bg-slate-950/40">
            <div className="mb-4 flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm font-semibold">
                <BriefcaseBusiness size={16} className="text-violet-600" /> Experience {index + 1}
              </span>
              <button onClick={() => remove(item.id)} className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-500" aria-label="Delete experience">
                <Trash2 size={16} />
              </button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Role" value={item.role} onChange={(e) => update(item.id, 'role', e.target.value)} placeholder="Product Designer" />
              <Input label="Company" value={item.company} onChange={(e) => update(item.id, 'company', e.target.value)} placeholder="Acme Inc." />
              <Input label="Location" value={item.location} onChange={(e) => update(item.id, 'location', e.target.value)} placeholder="Remote" />

              {/* Date fields - full width row for better visibility */}
              <div className="sm:col-span-2 grid grid-cols-2 gap-4">
                <Input label="Start Date" type="month" value={item.startDate} onChange={(e) => update(item.id, 'startDate', e.target.value)} />
                <div>
                  {item.current ? (
                    <label className="block">
                      <span className="field-label">End Date</span>
                      <div className="focus-ring flex h-11 w-full items-center rounded-xl border bg-violet-50 px-3.5 text-sm font-semibold text-violet-600 dark:bg-violet-950/30 dark:text-violet-400">
                        Present
                      </div>
                    </label>
                  ) : (
                    <Input label="End Date" type="month" value={item.endDate} onChange={(e) => update(item.id, 'endDate', e.target.value)} />
                  )}
                  {/* Currently Working toggle */}
                  <label className="mt-2 flex cursor-pointer items-center gap-2.5 select-none">
                    <span className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors duration-200 ${item.current ? 'bg-violet-600' : 'bg-slate-300 dark:bg-slate-600'}`}>
                      <input
                        type="checkbox"
                        checked={item.current}
                        onChange={(e) => handleCurrentToggle(item.id, e.target.checked)}
                        className="sr-only"
                      />
                      <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-sm transition-transform duration-200 ${item.current ? 'translate-x-[18px]' : 'translate-x-[3px]'}`} />
                    </span>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Currently working here</span>
                  </label>
                </div>
              </div>

              <Textarea label="Highlights" className="sm:col-span-2" value={item.description} onChange={(e) => update(item.id, 'description', e.target.value)} placeholder="Led a redesign that improved..." />
            </div>
          </div>
        ))}
      </div>
      <Button variant="secondary" className="mt-5 w-full" onClick={() => updateSection('experience', (items) => [...items, blank()])}>
        <Plus size={16} /> Add another role
      </Button>
    </div>
  );
}
