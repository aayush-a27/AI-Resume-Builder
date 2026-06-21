import { cn } from '@/utils/helpers';

export function Card({ children, className }) {
  return <div className={cn('rounded-2xl border bg-white shadow-soft dark:bg-slate-900', className)}>{children}</div>;
}
