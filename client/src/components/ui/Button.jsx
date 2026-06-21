import { LoaderCircle } from 'lucide-react';
import { cn } from '@/utils/helpers';

const variants = {
  primary: 'bg-violet-600 text-white shadow-lg shadow-violet-600/20 hover:bg-violet-700',
  secondary: 'border bg-white text-slate-700 hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800',
  ghost: 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800',
  danger: 'bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-950/40',
};

export function Button({ children, variant = 'primary', size = 'md', loading, className, ...props }) {
  const sizes = { sm: 'h-9 px-3 text-sm', md: 'h-11 px-4 text-sm', lg: 'h-12 px-5 text-base' };
  return (
    <button
      className={cn('inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition focus:outline-none focus:ring-4 focus:ring-violet-500/20 disabled:cursor-not-allowed disabled:opacity-60', variants[variant], sizes[size], className)}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading && <LoaderCircle size={16} className="animate-spin" />}
      {children}
    </button>
  );
}
