import { Logo } from './Logo';

export function Footer() {
  return <footer className="border-t bg-white py-10 dark:bg-slate-950"><div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 text-sm text-slate-500 sm:flex-row"><Logo /><p>Built for better career stories. © 2026 Resumind.</p></div></footer>;
}
