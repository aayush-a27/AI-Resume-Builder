import { GraduationCap, Plus, Trash2 } from 'lucide-react';
import { Button, Input } from '@/components/ui';
import { useResume } from '@/context/ResumeContext';
import { makeId } from '@/utils/helpers';

const blank = () => ({ id: makeId('edu'), degree: '', school: '', location: '', startDate: '', endDate: '' });

export function EducationForm() {
  const { resume, updateSection } = useResume();
  const update = (id, field, value) => updateSection('education', (items) => items.map((item) => item.id === id ? { ...item, [field]: value } : item));
  return <div><div className="mb-7"><h2 className="font-display text-2xl font-extrabold">Add your education</h2><p className="mt-2 text-sm leading-6 text-slate-500">Degrees, certifications, bootcamps—include what supports your next move.</p></div><div className="space-y-5">{resume.education.map((item,index)=><div key={item.id} className="rounded-2xl border bg-slate-50/70 p-4 dark:bg-slate-950/40"><div className="mb-4 flex items-center justify-between"><span className="flex items-center gap-2 text-sm font-semibold"><GraduationCap size={16} className="text-violet-600" /> Education {index+1}</span><button onClick={()=>updateSection('education',items=>items.filter(x=>x.id!==item.id))} className="rounded-lg p-2 text-slate-400 hover:text-red-500"><Trash2 size={16}/></button></div><div className="grid gap-4 sm:grid-cols-2"><Input label="Degree / qualification" value={item.degree} onChange={e=>update(item.id,'degree',e.target.value)} placeholder="BSc Computer Science" /><Input label="School" value={item.school} onChange={e=>update(item.id,'school',e.target.value)} placeholder="University name" /><Input label="Location" value={item.location} onChange={e=>update(item.id,'location',e.target.value)} placeholder="City, State" /><div className="grid grid-cols-2 gap-3"><Input label="Start year" value={item.startDate} onChange={e=>update(item.id,'startDate',e.target.value)} placeholder="2018" /><Input label="End year" value={item.endDate} onChange={e=>update(item.id,'endDate',e.target.value)} placeholder="2022" /></div></div></div>)}</div><Button variant="secondary" className="mt-5 w-full" onClick={()=>updateSection('education',items=>[...items,blank()])}><Plus size={16}/> Add education</Button></div>;
}
