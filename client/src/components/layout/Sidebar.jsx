import { Check, ChevronLeft, LayoutDashboard } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BUILDER_STEPS } from '@/lib/constants';
import { Logo } from './Logo';
import { cn } from '@/utils/helpers';

export function Sidebar({ step, onStepChange }) {
  return (
    <aside className="hidden h-screen w-64 shrink-0 border-r bg-white px-5 py-6 dark:bg-slate-950 lg:flex lg:flex-col">
      <Logo />
      <Link to="/dashboard" className="mt-8 flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-violet-600"><ChevronLeft size={15} /> Back to dashboard</Link>
      <div className="mt-8 space-y-1">
        {BUILDER_STEPS.map((item, index) => (
          <button key={item.id} onClick={() => onStepChange(index)} className={cn('flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition', index === step ? 'bg-violet-50 font-semibold text-violet-700 dark:bg-violet-500/10 dark:text-violet-300' : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-900')}>
            <span className={cn('grid h-7 w-7 place-items-center rounded-lg border text-xs font-semibold', index < step && 'border-violet-600 bg-violet-600 text-white', index === step && 'border-violet-200 bg-white dark:bg-slate-900')}>{index < step ? <Check size={14} /> : index + 1}</span>
            {item.label}
          </button>
        ))}
      </div>
      <div className="mt-auto rounded-2xl bg-slate-50 p-4 dark:bg-slate-900"><LayoutDashboard size={18} className="mb-2 text-violet-600" /><p className="text-xs font-semibold">Your progress saves automatically</p><p className="mt-1 text-xs leading-5 text-slate-500">Come back anytime. Your draft lives in this browser.</p></div>
    </aside>
  );
}
