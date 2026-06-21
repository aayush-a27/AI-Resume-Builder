import { FileText } from 'lucide-react';

export function EmptyState({ title = 'Nothing here yet', description = 'Add an item to get started.' }) {
  return (
    <div className="rounded-2xl border border-dashed p-8 text-center">
      <FileText className="mx-auto mb-3 text-slate-400" />
      <h3 className="font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-slate-500">{description}</p>
    </div>
  );
}
