import { useEffect, useState, useRef } from 'react';
import { Clock3, FilePlus2, Trash2, Edit3, Download } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Button, Card, Loader } from '@/components/ui';
import { Navbar } from '@/components/layout';
import { useResume } from '@/context/ResumeContext';
import { resumeApi } from '../services/resumeApi';
import { ResumePreview } from '@/features/preview';
import { downloadResumePdf } from '@/utils/downloadPdf';

export function DashboardPage() {
  const { resetResume } = useResume();
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [downloadingId, setDownloadingId] = useState(null);
  const [activeDownloadResume, setActiveDownloadResume] = useState(null);
  const hiddenPreviewRef = useRef(null);
  
  const navigate = useNavigate();

  const fetchResumes = async () => {
    try {
      const response = await resumeApi.list();
      setResumes(response.data);
    } catch (error) {
      console.error('Failed to fetch resumes:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResumes();
  }, []);

  const handleDelete = async (e, id) => {
    e.preventDefault(); // Prevent navigating to the builder
    if (!window.confirm('Are you sure you want to delete this resume?')) return;
    
    try {
      await resumeApi.delete(id);
      toast.success('Resume deleted successfully');
      setResumes(resumes.filter(r => r._id !== id));
    } catch (error) {
      toast.error('Failed to delete resume');
    }
  };

  const handleDownload = (e, resume) => {
    e.preventDefault();
    if (downloadingId) return; // Prevent multiple clicks
    
    setDownloadingId(resume._id);
    setActiveDownloadResume(resume);
    
    toast('Preparing PDF...', { icon: '⏳' });
    
    // Wait for React to mount the hidden component and for fonts/images to load
    setTimeout(async () => {
      if (hiddenPreviewRef.current) {
        try {
          const fileName = `${(resume.title || 'resume').replace(/[^a-z0-9]/gi, '_').toLowerCase()}.pdf`;
          await downloadResumePdf(hiddenPreviewRef.current, fileName);
          toast.success('Resume downloaded successfully!');
        } catch (error) {
          toast.error(error.message || 'Failed to download PDF');
        } finally {
          setDownloadingId(null);
          setActiveDownloadResume(null);
        }
      }
    }, 1500); // 1.5s delay to ensure robust rendering of the hidden template
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold text-violet-600">Workspace</p>
            <h1 className="mt-2 font-display text-4xl font-extrabold">Your resumes</h1>
            <p className="mt-2 text-slate-500">
              {loading ? 'Loading your resumes...' : `You have created ${resumes.length} resume${resumes.length === 1 ? '' : 's'}. Pick up where you left off, or start a fresh story.`}
            </p>
          </div>
          <Link to="/builder" onClick={resetResume}>
            <Button><FilePlus2 size={17} /> New resume</Button>
          </Link>
        </div>

        {loading ? (
          <div className="mt-20 flex justify-center"><Loader size="lg" /></div>
        ) : (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {resumes.map((resume) => (
              <Link key={resume._id} to={`/builder?id=${resume._id}`} className="block h-full">
                <Card className="group h-full flex flex-col overflow-hidden transition hover:-translate-y-1 hover:border-violet-300">
                  <div className="aspect-[1.414/1] bg-slate-100 p-5 dark:bg-slate-800">
                    <div className="h-full bg-white p-5 shadow-sm">
                      <div className="h-2 w-14 rounded bg-violet-500" />
                      <div className="mt-3 h-4 w-28 rounded bg-slate-800" />
                      <div className="mt-5 space-y-2">
                        {[80, 95, 70, 86].map((w, i) => (
                          <div key={i} className="h-1.5 rounded bg-slate-100" style={{ width: `${w}%` }} />
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-1 items-end justify-between p-5">
                    <div>
                      <h2 className="font-semibold">{resume.title || 'Untitled Resume'}</h2>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                        <Clock3 size={13} /> {new Date(resume.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button 
                        onClick={(e) => handleDownload(e, resume)}
                        className={`rounded-lg p-2 transition ${downloadingId === resume._id ? 'text-violet-600 bg-violet-50 dark:bg-violet-500/10' : 'text-slate-400 hover:bg-slate-100 hover:text-violet-600 dark:hover:bg-slate-800'}`} 
                        aria-label="Download resume"
                        disabled={downloadingId !== null}
                      >
                        {downloadingId === resume._id ? <Loader size="sm" /> : <Download size={18} />}
                      </button>
                      <button 
                        onClick={(e) => { e.preventDefault(); navigate(`/builder?id=${resume._id}`); }}
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-violet-600 dark:hover:bg-slate-800" 
                        aria-label="Edit resume"
                        disabled={downloadingId !== null}
                      >
                        <Edit3 size={18} />
                      </button>
                      <button 
                        onClick={(e) => handleDelete(e, resume._id)}
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-500/10 dark:hover:text-red-400" 
                        aria-label="Delete resume"
                        disabled={downloadingId !== null}
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}

            <Link to="/builder" onClick={resetResume} className="grid min-h-64 place-items-center rounded-2xl border border-dashed text-center text-slate-500 transition hover:border-violet-400 hover:bg-violet-50/40 hover:text-violet-600 dark:hover:bg-violet-500/5">
              <div>
                <FilePlus2 className="mx-auto mb-3" />
                <span className="text-sm font-semibold">Create another resume</span>
              </div>
            </Link>
          </div>
        )}
      </main>

      {/* Hidden element for PDF rendering */}
      {activeDownloadResume && (
        <div style={{ position: 'fixed', left: '-9999px', top: 0, zIndex: -100 }}>
          <ResumePreview ref={hiddenPreviewRef} data={activeDownloadResume} />
        </div>
      )}
    </div>
  );
}
