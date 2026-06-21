import { Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Logo() {
  return <Link to="/" className="flex items-center gap-2 font-display text-lg font-extrabold tracking-tight"><span className="grid h-8 w-8 place-items-center rounded-xl bg-violet-600 text-white"><Sparkles size={16} fill="currentColor" /></span>resumind</Link>;
}
