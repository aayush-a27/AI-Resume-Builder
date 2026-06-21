import { forwardRef } from 'react';
import { cn } from '@/utils/helpers';

export const Input = forwardRef(function Input({ label, error, icon: Icon, className, ...props }, ref) {
  return (
    <label className="block">
      {label && <span className="field-label">{label}</span>}
      <span className="relative block">
        {Icon && <Icon size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />}
        <input
          ref={ref}
          className={cn('focus-ring h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 dark:bg-slate-950 dark:text-white', Icon && 'pl-10', error && 'border-red-400', className)}
          {...props}
        />
      </span>
      {error && <span className="mt-1.5 block text-xs text-red-500">{error}</span>}
    </label>
  );
});
