import { Sparkles } from 'lucide-react';
import { Button, Textarea } from '@/components/ui';
import { useResume } from '@/context/ResumeContext';
import { useSummaryGenerator } from '../hooks/useSummaryGenerator';

export function SummaryGenerator() {
  const { resume, updateSection } = useResume();
  const { generate, loading } = useSummaryGenerator();
  return <div><div className="mb-7"><div className="flex items-start justify-between gap-4"><div><h2 className="font-display text-2xl font-extrabold">Tie it all together</h2><p className="mt-2 text-sm leading-6 text-slate-500">A strong summary gives recruiters a quick, memorable picture of your value.</p></div><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-500/10"><Sparkles size={20}/></span></div></div><Textarea label="Professional summary" value={resume.summary} onChange={e=>updateSection('summary',e.target.value)} className="min-h-44 leading-6" placeholder="Write 2–4 sentences about your experience, strengths and direction..." /><div className="mt-4 rounded-2xl border border-violet-100 bg-violet-50/60 p-4 dark:border-violet-500/20 dark:bg-violet-500/5"><p className="text-sm font-semibold text-violet-800 dark:text-violet-200">Need a first draft?</p><p className="mt-1 text-xs leading-5 text-violet-700/70 dark:text-violet-300/70">We’ll use the details you’ve added to create a concise summary. You stay in control of the final wording.</p><Button onClick={generate} loading={loading} size="sm" className="mt-3"><Sparkles size={15}/> Generate with AI</Button></div></div>;
}
