import { forwardRef } from 'react';
import { cn } from '@/utils/helpers';

export const Textarea = forwardRef(function Textarea({ label, error, className, ...props }, ref) {
  return (
    <label className="block">
      {label && <span className="field-label">{label}</span>}
      <textarea ref={ref} className={cn('focus-ring min-h-28 w-full resize-y rounded-xl border bg-white px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 dark:bg-slate-950 dark:text-white', className)} {...props} />
      {error && <span className="mt-1.5 block text-xs text-red-500">{error}</span>}
    </label>
  );
});
