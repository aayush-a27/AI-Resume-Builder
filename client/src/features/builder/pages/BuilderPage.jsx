import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Eye, PanelLeftClose, Save, X, CheckCircle, Download } from 'lucide-react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Button, Modal, Input } from '@/components/ui';
import { Logo, Sidebar } from '@/components/layout';
import { BUILDER_STEPS } from '@/lib/constants';
import { PersonalInfoForm } from '@/features/personal-info';
import { ExperienceForm } from '@/features/experience';
import { EducationForm } from '@/features/education';
import { SkillsForm } from '@/features/skills';
import { ProjectForm } from '@/features/projects';
import { SummaryGenerator } from '@/features/ai-summary';
import { TemplateSelector } from '@/features/templates';
import { ResumePreview } from '@/features/preview';
import { downloadResumePdf } from '@/utils/downloadPdf';
import { useResume } from '@/context/ResumeContext';
import { resumeApi } from '@/features/dashboard/services/resumeApi';

const forms = [PersonalInfoForm, ExperienceForm, EducationForm, ProjectForm, SkillsForm, SummaryGenerator, TemplateSelector];

export function BuilderPage() {
  const [step, setStep] = useState(0);
  const [mobilePreview, setMobilePreview] = useState(false);
  const [saving, setSaving] = useState(false);
  const [downloading, setDownloading] = useState(false);
  
  // Name prompt modal state
  const [namePrompt, setNamePrompt] = useState({ isOpen: false, action: null, tempName: '' });
  
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { resume, setResume, updateSection } = useResume();
  const previewRef = useRef(null);
  
  const Form = forms[step];
  const next = () => setStep(current => Math.min(forms.length - 1, current + 1));
  const previous = () => setStep(current => Math.max(0, current - 1));

  useEffect(() => {
    const id = searchParams.get('id');
    if (id) {
      resumeApi.get(id)
        .then((response) => setResume(response.data))
        .catch(() => toast.error('Failed to load resume'));
    }
  }, [searchParams, setResume]);

  const requireName = (actionFunction) => {
    if (!resume.title || resume.title === 'Untitled resume') {
      setNamePrompt({ isOpen: true, action: actionFunction, tempName: '' });
    } else {
      actionFunction(resume.title);
    }
  };

  const handleNameConfirm = (e) => {
    e.preventDefault();
    const finalName = namePrompt.tempName.trim() || 'Untitled resume';
    updateSection('title', finalName);
    setNamePrompt({ isOpen: false, action: null, tempName: '' });
    
    // Defer the action slightly so the state update has time to apply
    setTimeout(() => {
      if (namePrompt.action) namePrompt.action(finalName);
    }, 100);
  };

  const executeSave = async (titleToSave) => {
    setSaving(true);
    try {
      // Create a copy of the resume with the latest title
      const resumeData = { ...resume, title: titleToSave };
      if (resumeData._id) {
        await resumeApi.update(resumeData._id, resumeData);
      } else {
        const response = await resumeApi.create(resumeData);
        updateSection('_id', response.data._id);
      }
      toast.success('Resume saved successfully!');
      navigate('/dashboard');
    } catch (error) {
      toast.error('Failed to save resume');
    } finally {
      setSaving(false);
    }
  };

  const executeDownload = async (titleToUse) => {
    setDownloading(true);
    try {
      const fileName = `${titleToUse.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.pdf`;
      await downloadResumePdf(previewRef.current, fileName);
      toast.success('Your resume is ready');
    } catch (error) {
      toast.error(error.message || 'Could not export PDF');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#f6f6fa] dark:bg-[#0d0d16]">
      <Sidebar step={step} onStepChange={setStep} />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="no-print flex h-16 shrink-0 items-center justify-between border-b bg-white px-4 dark:bg-slate-950 sm:px-6">
          <div className="lg:hidden"><Logo /></div>
          <div className="hidden items-center gap-2 text-xs text-slate-500 lg:flex"><Save size={14} className="text-emerald-500" /> Saved locally</div>
          <div className="flex items-center gap-2">
            <button onClick={() => setMobilePreview(true)} className="grid h-10 w-10 place-items-center rounded-xl border bg-white dark:bg-slate-900 xl:hidden" aria-label="Preview"><Eye size={17} /></button>
            <Button onClick={() => requireName(executeDownload)} loading={downloading} variant="outline" size="sm">
              <Download size={16} /> Download PDF
            </Button>
            <Link to="/dashboard" className="ml-1 grid h-10 w-10 place-items-center rounded-xl text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"><X size={19} /></Link>
          </div>
        </header>
        
        <div className="no-print scrollbar-none flex items-center gap-1 overflow-x-auto border-b bg-white px-4 py-2 dark:bg-slate-950 lg:hidden">
          {BUILDER_STEPS.map((item, index) => (
            <button key={item.id} onClick={() => setStep(index)} className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold ${index === step ? 'bg-violet-600 text-white' : 'text-slate-400'}`}>
              {item.shortLabel}
            </button>
          ))}
        </div>
        
        <main className="flex min-h-0 flex-1">
          <section className="no-print flex w-full min-w-0 flex-col border-r bg-white dark:bg-slate-950 xl:w-[48%]">
            <div className="flex-1 overflow-y-auto">
              <AnimatePresence mode="wait">
                <motion.div key={step} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }} transition={{ duration: .16 }} className="mx-auto max-w-2xl p-5 pb-10 sm:p-8 lg:p-10">
                  <div className="mb-7 flex items-center justify-between text-xs font-semibold text-slate-400">
                    <span>Step {step + 1} of {forms.length}</span>
                    <span>{Math.round(((step + 1) / forms.length) * 100)}% complete</span>
                  </div>
                  <div className="mb-8 h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <motion.div className="h-full rounded-full bg-violet-600" animate={{ width: `${((step + 1) / forms.length) * 100}%` }} />
                  </div>
                  <Form />
                </motion.div>
              </AnimatePresence>
            </div>
            <footer className="flex shrink-0 items-center justify-between border-t bg-white px-5 py-4 dark:bg-slate-950 sm:px-8">
              <Button variant="ghost" onClick={previous} disabled={step === 0}><ArrowLeft size={16} /> Back</Button>
              {step < forms.length - 1 ? (
                <Button onClick={next}>Continue <ArrowRight size={16} /></Button>
              ) : (
                <div className="flex gap-2">
                  <Button onClick={() => requireName(executeDownload)} loading={downloading} variant="outline">
                    <Download size={16} /> Download PDF
                  </Button>
                  <Button onClick={() => requireName(executeSave)} disabled={saving}>
                    <CheckCircle size={16} /> {saving ? 'Saving...' : 'Done'}
                  </Button>
                </div>
              )}
            </footer>
          </section>
          
          <section className="hidden flex-1 overflow-auto bg-[#e9e9f0] p-8 dark:bg-slate-900 xl:block">
            <div className="sticky top-0 mb-5 flex items-center justify-between text-xs font-semibold text-slate-500">
              <span className="flex items-center gap-2"><PanelLeftClose size={15} /> Live preview</span>
              <span>A4 · Auto updating</span>
            </div>
            <div className="origin-top" style={{ transform: 'scale(.66)', transformOrigin: 'top center', height: 'calc(297mm * .66)' }}>
              <ResumePreview ref={previewRef} />
            </div>
          </section>
        </main>
      </div>
      
      <AnimatePresence>
        {mobilePreview && (
          <motion.div className="fixed inset-0 z-50 overflow-auto bg-slate-900/95 p-4 xl:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mb-4 flex items-center justify-between text-white">
              <span className="font-semibold">Resume preview</span>
              <button onClick={() => setMobilePreview(false)} className="rounded-lg p-2 hover:bg-white/10"><X /></button>
            </div>
            <div className="origin-top" style={{ transform: 'scale(.42)', transformOrigin: 'top left', width: '238%' }}>
              <ResumePreview />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Modal open={namePrompt.isOpen} onClose={() => setNamePrompt({ isOpen: false, action: null, tempName: '' })} title="Name your resume">
        <form onSubmit={handleNameConfirm}>
          <p className="mb-4 text-sm text-slate-500">Please provide a name for your resume before proceeding.</p>
          <Input 
            autoFocus
            placeholder="e.g. Software Engineer - Google"
            value={namePrompt.tempName}
            onChange={(e) => setNamePrompt({ ...namePrompt, tempName: e.target.value })}
            className="mb-5"
          />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => setNamePrompt({ isOpen: false, action: null, tempName: '' })}>Cancel</Button>
            <Button type="submit" disabled={!namePrompt.tempName.trim()}>Confirm</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
