import { Plus, X } from 'lucide-react';
import { useState } from 'react';
import { Button, Input } from '@/components/ui';
import { useResume } from '@/context/ResumeContext';

export function SkillsForm() {
  const { resume, updateSection } = useResume();
  const [skill, setSkill] = useState('');
  const add = () => { const value = skill.trim(); if (value && !resume.skills.includes(value)) updateSection('skills', [...resume.skills, value]); setSkill(''); };
  return <div><div className="mb-7"><h2 className="font-display text-2xl font-extrabold">What are you great at?</h2><p className="mt-2 text-sm leading-6 text-slate-500">Mix technical skills, tools, methods, and relevant strengths.</p></div><div className="flex gap-2"><Input className="flex-1" value={skill} onChange={e=>setSkill(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();add();}}} placeholder="Type a skill and press Enter" /><Button onClick={add} aria-label="Add skill"><Plus size={17}/></Button></div><div className="mt-6 flex min-h-28 flex-wrap content-start gap-2 rounded-2xl border border-dashed p-4">{resume.skills.length ? resume.skills.map(item=><span key={item} className="inline-flex h-9 items-center gap-2 rounded-xl bg-violet-50 px-3 text-sm font-medium text-violet-700 dark:bg-violet-500/10 dark:text-violet-300">{item}<button onClick={()=>updateSection('skills',resume.skills.filter(x=>x!==item))} aria-label={`Remove ${item}`}><X size={14}/></button></span>) : <p className="m-auto text-sm text-slate-400">Your skills will appear here</p>}</div><div className="mt-6"><p className="field-label">Popular suggestions</p><div className="flex flex-wrap gap-2">{['Leadership','Communication','Data analysis','Project management','JavaScript','Customer research'].filter(x=>!resume.skills.includes(x)).map(item=><button key={item} onClick={()=>updateSection('skills',[...resume.skills,item])} className="rounded-lg border px-2.5 py-1.5 text-xs text-slate-500 hover:border-violet-300 hover:text-violet-600">+ {item}</button>)}</div></div></div>;
}
