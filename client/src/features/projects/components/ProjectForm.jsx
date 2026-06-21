import { FolderKanban, Plus, Trash2 } from 'lucide-react';
import { Button, Input, Textarea } from '@/components/ui';
import { useResume } from '@/context/ResumeContext';
import { makeId } from '@/utils/helpers';

const blank = () => ({ id: makeId('proj'), title: '', description: '', technologies: '', githubLink: '', liveLink: '' });

export function ProjectForm() {
  const { resume, updateSection } = useResume();
  const update = (id, field, value) => updateSection('projects', (items) => items.map((item) => item.id === id ? { ...item, [field]: value } : item));
  const remove = (id) => updateSection('projects', (items) => items.filter((item) => item.id !== id));
  return (
    <div><div className="mb-7"><h2 className="font-display text-2xl font-extrabold">Showcase your projects</h2><p className="mt-2 text-sm leading-6 text-slate-500">Highlight work that demonstrates your skills—side projects, open source, freelance.</p></div>
      <div className="space-y-5">{resume.projects.map((item, index) => <div key={item.id} className="rounded-2xl border bg-slate-50/70 p-4 dark:bg-slate-950/40">
        <div className="mb-4 flex items-center justify-between"><span className="flex items-center gap-2 text-sm font-semibold"><FolderKanban size={16} className="text-violet-600" /> Project {index + 1}</span><button onClick={() => remove(item.id)} className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-500" aria-label="Delete project"><Trash2 size={16} /></button></div>
        <div className="grid gap-4 sm:grid-cols-2"><Input label="Project title" value={item.title} onChange={(e) => update(item.id, 'title', e.target.value)} placeholder="E-commerce Platform" /><Input label="Technologies used" value={item.technologies} onChange={(e) => update(item.id, 'technologies', e.target.value)} placeholder="React, Node.js, MongoDB" /><Input label="GitHub link (optional)" value={item.githubLink} onChange={(e) => update(item.id, 'githubLink', e.target.value)} placeholder="https://github.com/user/repo" /><Input label="Live link (optional)" value={item.liveLink} onChange={(e) => update(item.id, 'liveLink', e.target.value)} placeholder="https://myproject.com" /><Textarea label="Description" className="sm:col-span-2" value={item.description} onChange={(e) => update(item.id, 'description', e.target.value)} placeholder="Built a full-stack app that..." /></div>
      </div>)}</div>
      <Button variant="secondary" className="mt-5 w-full" onClick={() => updateSection('projects', (items) => [...items, blank()])}><Plus size={16} /> Add project</Button>
    </div>
  );
}
