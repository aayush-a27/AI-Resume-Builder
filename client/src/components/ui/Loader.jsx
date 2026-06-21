export function Loader({ label = 'Loading' }) {
  return <div className="flex items-center gap-3 text-sm text-slate-500"><span className="h-5 w-5 animate-spin rounded-full border-2 border-violet-200 border-t-violet-600" />{label}</div>;
}
