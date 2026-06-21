import { motion } from 'framer-motion';
import { ArrowRight, Check, FileText, ShieldCheck, Sparkles, WandSparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui';
import { Footer, Navbar } from '@/components/layout';

const features = [
  { icon: WandSparkles, title: 'Write with clarity', text: 'Turn rough notes into focused, role-ready language with practical AI guidance.' },
  { icon: FileText, title: 'Design that performs', text: 'Choose from recruiter-friendly templates built for readability and ATS compatibility.' },
  { icon: ShieldCheck, title: 'Your story, kept private', text: 'Draft locally and decide exactly when your data leaves your device.' },
];

export function HomePage() {
  return (
    <div className="min-h-screen overflow-hidden">
      <Navbar />
      <main>
        <section className="relative mx-auto max-w-7xl px-5 pb-24 pt-20 text-center lg:px-8 lg:pt-28">
          <div className="absolute left-1/2 top-0 -z-10 h-[520px] w-[760px] -translate-x-1/2 rounded-full bg-violet-200/50 blur-[110px] dark:bg-violet-900/20" />
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-flex items-center gap-2 rounded-full border bg-white px-4 py-2 text-xs font-semibold text-violet-700 shadow-sm dark:bg-slate-900 dark:text-violet-300"><Sparkles size={14} /> A smarter way to tell your career story</span>
            <h1 className="mx-auto mt-7 max-w-4xl font-display text-5xl font-extrabold leading-[1.06] tracking-[-0.045em] sm:text-6xl lg:text-7xl">A resume that sounds like <span className="text-violet-600">you, at your best.</span></h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-500">Build a polished, focused resume with thoughtful AI support, beautiful templates, and none of the blank-page dread.</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><Link to="/builder"><Button size="lg">Create my resume <ArrowRight size={17} /></Button></Link><a href="#how-it-works"><Button variant="secondary" size="lg">See how it works</Button></a></div>
            <div className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs font-medium text-slate-500"><span className="flex items-center gap-1.5"><Check size={14} className="text-emerald-500" /> No credit card</span><span className="flex items-center gap-1.5"><Check size={14} className="text-emerald-500" /> Export to PDF</span><span className="flex items-center gap-1.5"><Check size={14} className="text-emerald-500" /> Private by default</span></div>
          </motion.div>
          <motion.div className="mx-auto mt-16 max-w-4xl rounded-[2rem] border bg-slate-900 p-2 shadow-2xl shadow-violet-900/20" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .18 }}>
            <div className="overflow-hidden rounded-[1.55rem] bg-[#f4f3f8] p-4 sm:p-8">
              <div className="mx-auto aspect-[1.414/1] max-w-2xl bg-white p-6 text-left shadow-xl sm:p-10">
                <p className="text-xs font-bold uppercase tracking-[.25em] text-violet-600">Product designer</p><h2 className="mt-2 font-display text-3xl font-bold text-slate-900">Jordan Lee</h2><div className="my-5 h-px bg-slate-200" /><div className="grid grid-cols-[1fr_.46fr] gap-8"><div><h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Experience</h3><p className="mt-3 text-sm font-bold text-slate-800">Senior Product Designer</p><p className="text-xs text-slate-500">Northstar Labs · 2022—Present</p><div className="mt-3 space-y-2">{[1,2,3].map(i => <div key={i} className="h-2 rounded bg-slate-100" style={{ width: `${100 - i * 8}%` }} />)}</div></div><div><h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Strengths</h3><div className="mt-3 flex flex-wrap gap-2">{['Strategy','Research','Systems'].map(item => <span key={item} className="rounded bg-violet-50 px-2 py-1 text-[10px] font-semibold text-violet-700">{item}</span>)}</div></div></div>
              </div>
            </div>
          </motion.div>
        </section>
        <section id="features" className="border-y bg-white py-24 dark:bg-slate-950"><div className="mx-auto max-w-7xl px-5 lg:px-8"><div className="max-w-xl"><p className="text-sm font-bold text-violet-600">Everything you need</p><h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight">Less fuss. Better applications.</h2></div><div className="mt-12 grid gap-5 md:grid-cols-3">{features.map(({ icon: Icon, title, text }) => <div key={title} className="rounded-2xl border p-6"><span className="grid h-11 w-11 place-items-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-500/10"><Icon size={21} /></span><h3 className="mt-5 font-display text-lg font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{text}</p></div>)}</div></div></section>
        <section id="how-it-works" className="py-24"><div className="mx-auto max-w-5xl px-5 text-center"><p className="text-sm font-bold text-violet-600">Simple by design</p><h2 className="mt-3 font-display text-4xl font-extrabold">From blank page to ready-to-send</h2><div className="mt-14 grid gap-8 md:grid-cols-3">{['Add your experience','Sharpen your story','Choose and download'].map((title, i) => <div key={title}><span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-ink font-display font-bold text-white dark:bg-violet-600">0{i+1}</span><h3 className="mt-5 font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{['Start with the facts. Your draft saves as you go.','Use AI when you want a clearer, stronger version.','Pick a look, review your work, and export a crisp PDF.'][i]}</p></div>)}</div></div></section>
      </main>
      <Footer />
    </div>
  );
}
